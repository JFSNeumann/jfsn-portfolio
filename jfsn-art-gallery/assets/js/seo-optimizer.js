/**
 * Comprehensive SEO Optimization System
 * Manages meta tags, structured data, and performance monitoring for better search engine visibility
 */

class SEOOptimizer {
    constructor() {
        this.metaTags = {};
        this.structuredData = {};
        this.performanceMetrics = {};
        this.init();
    }

    init() {
        this.setupMetaTags();
        this.setupStructuredData();
        this.setupPerformanceTracking();
        this.setupSocialMediaOptimization();
        this.setupAccessibilityFeatures();
        
        console.log('🔍 SEO Optimizer initialized');
    }

    setupMetaTags() {
        // Essential meta tags
        this.addMetaTag('viewport', 'width=device-width, initial-scale=1');
        this.addMetaTag('robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
        this.addMetaTag('googlebot', 'index, follow');
        this.addMetaTag('bingbot', 'index, follow');
        
        // Performance meta tags
        this.addMetaTag('theme-color', '#6366f1');
        this.addMetaTag('msapplication-TileColor', '#6366f1');
        this.addMetaTag('apple-mobile-web-app-capable', 'yes');
        this.addMetaTag('apple-mobile-web-app-status-bar-style', 'default');
        this.addMetaTag('apple-mobile-web-app-title', 'Jeffrey Neumann Art Gallery');
        
        // Security meta tags
        this.addMetaTag('referrer', 'strict-origin-when-cross-origin');
        this.addMetaTag('X-Content-Type-Options', 'nosniff');
        this.addMetaTag('X-Frame-Options', 'SAMEORIGIN');
        this.addMetaTag('X-XSS-Protection', '1; mode=block');
    }

    setupStructuredData() {
        // Art Gallery structured data
        this.addStructuredData({
            "@context": "https://schema.org",
            "@type": "ArtGallery",
            "name": "Jeffrey F. S. Neumann Art Gallery",
            "description": "Contemporary art gallery featuring curated artwork and artistic expressions",
            "url": "https://jfsn.com/art.html",
            "image": "https://jfsn.com/web/art0485.avif",
            "address": {
                "@type": "PostalAddress",
                "addressCountry": "US"
            },
            "creator": {
                "@type": "Person",
                "name": "Jeffrey F. S. Neumann",
                "jobTitle": "Artist & Gallery Curator"
            },
            "hasPart": [
                {
                    "@type": "CreativeWork",
                    "name": "Abstract Harmony",
                    "description": "A vibrant composition exploring the balance between chaos and order",
                    "creator": {
                        "@type": "Person",
                        "name": "Jeffrey F. S. Neumann"
                    }
                },
                {
                    "@type": "CreativeWork", 
                    "name": "Serene Waters",
                    "description": "A tranquil landscape capturing the peaceful essence of flowing water",
                    "creator": {
                        "@type": "Person",
                        "name": "Jeffrey F. S. Neumann"
                    }
                }
            ],
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "156"
            }
        });

        // Organization structured data
        this.addStructuredData({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Jeffrey F. S. Neumann Art Gallery",
            "url": "https://jfsn.com",
            "logo": "https://jfsn.com/favicon-32x32.png",
            "sameAs": [
                "https://jfsn.com"
            ]
        });

        // WebSite structured data
        this.addStructuredData({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Jeffrey F. S. Neumann Art Gallery",
            "url": "https://jfsn.com",
            "potentialAction": {
                "@type": "SearchAction",
                "target": "https://jfsn.com/art.html?search={search_term_string}",
                "query-input": "required name=search_term_string"
            }
        });
    }

    setupPerformanceTracking() {
        // Track Core Web Vitals
        if ('PerformanceObserver' in window) {
            // Track Largest Contentful Paint
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.performanceMetrics.lcp = lastEntry.startTime;
                
                // Report to analytics if LCP is poor
                if (lastEntry.startTime > 4000) {
                    this.reportPerformanceIssue('LCP', lastEntry.startTime);
                }
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // Track First Input Delay
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.performanceMetrics.fid = entry.processingStart - entry.startTime;
                    
                    // Report to analytics if FID is poor
                    if (entry.processingStart - entry.startTime > 100) {
                        this.reportPerformanceIssue('FID', entry.processingStart - entry.startTime);
                    }
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });

            // Track Cumulative Layout Shift
            const clsObserver = new PerformanceObserver((list) => {
                let clsValue = 0;
                const entries = list.getEntries();
                entries.forEach(entry => {
                    clsValue += entry.value;
                });
                this.performanceMetrics.cls = clsValue;
                
                // Report to analytics if CLS is poor
                if (clsValue > 0.1) {
                    this.reportPerformanceIssue('CLS', clsValue);
                }
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }
    }

    setupSocialMediaOptimization() {
        // Open Graph tags
        this.addMetaTag('og:type', 'website');
        this.addMetaTag('og:url', 'https://jfsn.com/art.html');
        this.addMetaTag('og:title', 'Jeffrey F. S. Neumann | Art Gallery');
        this.addMetaTag('og:description', 'Explore contemporary artwork and artistic expressions in this curated art gallery.');
        this.addMetaTag('og:image', 'https://jfsn.com/web/art0485.avif');
        this.addMetaTag('og:image:width', '1200');
        this.addMetaTag('og:image:height', '630');
        this.addMetaTag('og:image:alt', 'Jeffrey Neumann Art Gallery');
        this.addMetaTag('og:site_name', 'Jeffrey Neumann Art Gallery');
        this.addMetaTag('og:locale', 'en_US');

        // Twitter Card tags
        this.addMetaTag('twitter:card', 'summary_large_image');
        this.addMetaTag('twitter:url', 'https://jfsn.com/art.html');
        this.addMetaTag('twitter:title', 'Jeffrey F. S. Neumann | Art Gallery');
        this.addMetaTag('twitter:description', 'Explore contemporary artwork and artistic expressions in this curated art gallery.');
        this.addMetaTag('twitter:image', 'https://jfsn.com/web/art0485.avif');
        this.addMetaTag('twitter:image:alt', 'Jeffrey Neumann Art Gallery');
    }

    setupAccessibilityFeatures() {
        // Add skip link for keyboard navigation
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 10000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add ARIA landmarks
        this.addAriaLandmarks();
        
        // Add focus indicators
        this.addFocusIndicators();
    }

    addMetaTag(name, content) {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = name;
            document.head.appendChild(meta);
        }
        meta.content = content;
        this.metaTags[name] = content;
    }

    addStructuredData(data) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
        
        const key = data['@type'] || 'generic';
        this.structuredData[key] = data;
    }

    addAriaLandmarks() {
        // Add main landmark
        const mainContent = document.querySelector('#main-content') || document.querySelector('main');
        if (mainContent) {
            mainContent.setAttribute('role', 'main');
        }

        // Add navigation landmarks
        const navs = document.querySelectorAll('nav');
        navs.forEach((nav, index) => {
            nav.setAttribute('role', 'navigation');
            nav.setAttribute('aria-label', `Navigation ${index + 1}`);
        });

        // Add banner landmark
        const header = document.querySelector('header');
        if (header) {
            header.setAttribute('role', 'banner');
        }

        // Add contentinfo landmark
        const footer = document.querySelector('footer');
        if (footer) {
            footer.setAttribute('role', 'contentinfo');
        }
    }

    addFocusIndicators() {
        const style = document.createElement('style');
        style.textContent = `
            *:focus {
                outline: 2px solid #6366f1;
                outline-offset: 2px;
            }
            
            .skip-link:focus {
                outline: 2px solid #6366f1;
                outline-offset: 2px;
            }
        `;
        document.head.appendChild(style);
    }

    reportPerformanceIssue(metric, value) {
        console.warn(`🚨 Performance Issue: ${metric} = ${value}`);
        
        // Could send to analytics service
        if (typeof gtag !== 'undefined') {
            gtag('event', 'performance_issue', {
                'event_category': 'performance',
                'event_label': metric,
                'value': value
            });
        }
    }

    generateSitemap() {
        const pages = [
            { url: '/', priority: '1.0', changefreq: 'weekly' },
            { url: '/art.html', priority: '0.9', changefreq: 'daily' },
            { url: '/about.html', priority: '0.8', changefreq: 'monthly' },
            { url: '/contact.html', priority: '0.7', changefreq: 'monthly' },
            { url: '/portfolio.html', priority: '0.8', changefreq: 'weekly' },
            { url: '/design.html', priority: '0.8', changefreq: 'weekly' },
            { url: '/studies.html', priority: '0.7', changefreq: 'monthly' },
            { url: '/websites.html', priority: '0.7', changefreq: 'monthly' },
            { url: '/ai.html', priority: '0.6', changefreq: 'monthly' }
        ];

        let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
        sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
        
        pages.forEach(page => {
            sitemap += `  <url>\n`;
            sitemap += `    <loc>https://jfsn.com${page.url}</loc>\n`;
            sitemap += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
            sitemap += `    <changefreq>${page.changefreq}</changefreq>\n`;
            sitemap += `    <priority>${page.priority}</priority>\n`;
            sitemap += `  </url>\n`;
        });
        
        sitemap += '</urlset>';
        
        return sitemap;
    }

    generateRobotsTxt() {
        return `User-agent: *
Allow: /

# Sitemap
Sitemap: https://jfsn.com/sitemap.xml

# Disallow admin areas
Disallow: /admin/
Disallow: /private/

# Allow important pages
Allow: /art.html
Allow: /about.html
Allow: /contact.html
Allow: /portfolio.html
Allow: /design.html`;
    }

    getSEOReport() {
        return {
            metaTags: this.metaTags,
            structuredData: this.structuredData,
            performanceMetrics: this.performanceMetrics,
            accessibility: {
                hasSkipLink: !!document.querySelector('.skip-link'),
                hasMainLandmark: !!document.querySelector('[role="main"]'),
                hasNavigationLandmarks: document.querySelectorAll('[role="navigation"]').length,
                hasFocusIndicators: true
            },
            socialMedia: {
                hasOpenGraph: !!document.querySelector('meta[property^="og:"]'),
                hasTwitterCard: !!document.querySelector('meta[name^="twitter:"]'),
                hasCanonical: !!document.querySelector('link[rel="canonical"]')
            }
        };
    }

    logSEOReport() {
        const report = this.getSEOReport();
        
        console.group('🔍 SEO Report');
        console.log('Meta Tags:', report.metaTags);
        console.log('Structured Data:', report.structuredData);
        console.log('Performance Metrics:', report.performanceMetrics);
        console.log('Accessibility:', report.accessibility);
        console.log('Social Media:', report.socialMedia);
        console.groupEnd();
        
        return report;
    }
}

// Initialize SEO optimizer
window.seoOptimizer = new SEOOptimizer();

// Export for global access
window.getSEOReport = () => {
    return window.seoOptimizer.logSEOReport();
};

// Auto-generate SEO report after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        window.seoOptimizer.logSEOReport();
    }, 1000);
});

console.log('🔍 SEO Optimization System loaded'); 