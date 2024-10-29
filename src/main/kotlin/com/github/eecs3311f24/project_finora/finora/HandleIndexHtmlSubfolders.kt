package com.github.eecs3311f24.project_finora.finora

import jakarta.servlet.http.HttpServletRequest
import org.springframework.context.annotation.Configuration
import org.springframework.core.Ordered
import org.springframework.core.io.Resource
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer
import org.springframework.web.servlet.resource.PathResourceResolver
import org.springframework.web.servlet.resource.ResourceResolverChain

/**
 * Needed because Gatsby generates pages as /page-name/index.html
 * https://stackoverflow.com/a/69647129
 */
@Configuration
class HandleIndexHtmlSubfolders : WebMvcConfigurer {

    class IndexHtmlSubfolderResourceResolver : PathResourceResolver() {

        override fun resolveResourceInternal(
            request: HttpServletRequest?,
            requestPath: String,
            locations: MutableList<out Resource>,
            chain: ResourceResolverChain
        ): Resource? {
            val resource = super.resolveResourceInternal(request, requestPath, locations, chain);
            if (resource != null) return resource;
            var suffix = "index.html";
            if (requestPath.last() != '/') suffix = "/$suffix";
            return super.resolveResourceInternal(request, requestPath + suffix, locations, chain);
        }

    }

    override fun addResourceHandlers(registry: ResourceHandlerRegistry) {
        super.addResourceHandlers(registry)
        registry.setOrder(Ordered.LOWEST_PRECEDENCE).addResourceHandler("/**")
            .addResourceLocations(
                // Default spring boot locations
                "classpath:/public/",
                "classpath:/static/",
                "classpath:/resources/",
                "classpath:/META-INF/resources/"
            )
            .resourceChain(true).addResolver(IndexHtmlSubfolderResourceResolver());
    }
}
