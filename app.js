// Creative Parking Solutions Slideshow Application
class CPSSlideshow {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 15;
        this.charts = {};
        this.touchStartX = 0;
        this.touchEndX = 0;
        
        this.init();
    }

    init() {
        this.createSlideIndicators();
        this.setupNavigation();
        this.setupKeyboardControls();
        this.setupTouchControls();
        this.setupFullscreen();
        this.initializeCharts();
        this.startCounterAnimations();
        this.updateProgress();
        this.updateSlideCounter();
    }

    // Navigation Setup
    setupNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.previousSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.nextSlide();
            });
        }

        this.updateNavigationButtons();
    }

    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ':
                case 'Spacebar':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
                case 'F11':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
            }
        });
    }

    setupTouchControls() {
        const container = document.querySelector('.slideshow-container');
        
        container.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
    }

    setupFullscreen() {
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        }
    }

    // Slide Navigation
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides) return;

        // Hide current slide
        const currentSlideElement = document.querySelector('.slide.active');
        if (currentSlideElement) {
            currentSlideElement.classList.remove('active');
        }

        // Show target slide
        const targetSlide = document.querySelector(`[data-slide="${slideNumber}"]`);
        if (targetSlide) {
            targetSlide.classList.add('active');
        }

        this.currentSlide = slideNumber;
        this.updateProgress();
        this.updateSlideCounter();
        this.updateNavigationButtons();
        this.updateSlideIndicators();
        
        // Trigger slide-specific animations
        setTimeout(() => {
            this.triggerSlideAnimations(slideNumber);
        }, 100);
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }

    // UI Updates
    updateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const progressPercent = (this.currentSlide / this.totalSlides) * 100;
            progressFill.style.width = `${progressPercent}%`;
        }
    }

    updateSlideCounter() {
        const currentSlideEl = document.getElementById('currentSlide');
        const totalSlidesEl = document.getElementById('totalSlides');
        
        if (currentSlideEl) currentSlideEl.textContent = this.currentSlide;
        if (totalSlidesEl) totalSlidesEl.textContent = this.totalSlides;
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) prevBtn.disabled = this.currentSlide === 1;
        if (nextBtn) nextBtn.disabled = this.currentSlide === this.totalSlides;
    }

    createSlideIndicators() {
        const indicatorsContainer = document.getElementById('slideIndicators');
        if (!indicatorsContainer) return;

        // Clear existing indicators
        indicatorsContainer.innerHTML = '';
        
        for (let i = 1; i <= this.totalSlides; i++) {
            const indicator = document.createElement('div');
            indicator.className = 'indicator';
            indicator.setAttribute('data-slide-target', i);
            if (i === 1) indicator.classList.add('active');
            
            indicator.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.goToSlide(i);
            });
            
            indicatorsContainer.appendChild(indicator);
        }
    }

    updateSlideIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            const isActive = index + 1 === this.currentSlide;
            indicator.classList.toggle('active', isActive);
        });
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen not supported:', err);
            });
        } else {
            document.exitFullscreen().catch(err => {
                console.log('Exit fullscreen error:', err);
            });
        }
    }

    // Chart Creation
    initializeCharts() {
        // Wait for DOM to be ready and then initialize charts
        setTimeout(() => {
            this.createMarketGrowthChart();
            this.createSegmentationChart();
            this.createCompetitiveChart();
            this.createPartnershipChart();
            this.createSocialMediaChart();
            this.createTimelineChart();
            this.createRevenueChart();
        }, 500);
    }

    createMarketGrowthChart() {
        const ctx = document.getElementById('marketGrowthChart');
        if (!ctx) return;

        this.charts.marketGrowth = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2024', '2025', '2026', '2027', '2028', '2029', '2030'],
                datasets: [{
                    label: 'Market Size (Billions USD)',
                    data: [2.47, 2.92, 3.45, 4.08, 4.82, 5.71, 6.70],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#1FB8CD',
                    pointBorderColor: '#1FB8CD',
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        callbacks: {
                            label: function(context) {
                                return `$${context.parsed.y}B`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 2,
                        max: 7,
                        ticks: {
                            callback: function(value) {
                                return '$' + value + 'B';
                            }
                        }
                    }
                }
            }
        });
    }

    createSegmentationChart() {
        const ctx = document.getElementById('segmentationChart');
        if (!ctx) return;

        this.charts.segmentation = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Casinos', 'Hotels', 'Airports', 'Malls', 'Municipal'],
                datasets: [{
                    label: 'Growth Rate (%)',
                    data: [25, 22, 20, 18, 15],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderWidth: 2
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 30,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    createCompetitiveChart() {
        const ctx = document.getElementById('competitiveChart');
        if (!ctx) return;

        this.charts.competitive = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['SpotHero', 'PayByPhone', 'CPS Target', 'ParkMobile', 'FlashParking', 'ParkWhiz'],
                datasets: [{
                    label: 'Revenue (Millions USD)',
                    data: [77.4, 39.2, 35.0, 32.7, 18.0, 15.0],
                    backgroundColor: ['#DB4545', '#D2BA4C', '#1FB8CD', '#964325', '#944454', '#13343B'],
                    borderColor: ['#DB4545', '#D2BA4C', '#1FB8CD', '#964325', '#944454', '#13343B'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 80,
                        ticks: {
                            callback: function(value) {
                                return '$' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    createPartnershipChart() {
        const ctx = document.getElementById('partnershipChart');
        if (!ctx) return;

        this.charts.partnership = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Technology Partners',
                    data: [
                        { x: 8, y: 7 },
                        { x: 6, y: 8 },
                        { x: 7, y: 6 }
                    ],
                    backgroundColor: '#1FB8CD',
                    borderColor: '#1FB8CD',
                    pointRadius: 12
                }, {
                    label: 'Venue Partners',
                    data: [
                        { x: 9, y: 9 },
                        { x: 8, y: 8 },
                        { x: 7, y: 9 }
                    ],
                    backgroundColor: '#FFC185',
                    borderColor: '#FFC185',
                    pointRadius: 12
                }, {
                    label: 'Service Partners',
                    data: [
                        { x: 6, y: 7 },
                        { x: 5, y: 6 },
                        { x: 7, y: 5 }
                    ],
                    backgroundColor: '#B4413C',
                    borderColor: '#B4413C',
                    pointRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: false,
                        min: 4,
                        max: 10,
                        title: {
                            display: true,
                            text: 'Strategic Value'
                        }
                    },
                    y: {
                        beginAtZero: false,
                        min: 4,
                        max: 10,
                        title: {
                            display: true,
                            text: 'Implementation Ease'
                        }
                    }
                }
            }
        });
    }

    createSocialMediaChart() {
        const ctx = document.getElementById('socialMediaChart');
        if (!ctx) return;

        this.charts.socialMedia = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['LinkedIn', 'Instagram', 'YouTube', 'Content Creation', 'TikTok'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    createTimelineChart() {
        const ctx = document.getElementById('timelineChart');
        if (!ctx) return;

        this.charts.timeline = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Duration (Days)',
                    data: [7, 7, 7, 9],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        ticks: {
                            callback: function(value) {
                                return value + ' days';
                            }
                        }
                    }
                }
            }
        });
    }

    createRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Year 1', 'Year 2', 'Year 3'],
                datasets: [{
                    label: 'Conservative Scenario',
                    data: [2, 10, 25],
                    borderColor: '#5D878F',
                    backgroundColor: 'rgba(93, 135, 143, 0.1)',
                    borderWidth: 4,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: '#5D878F',
                    pointBorderColor: '#5D878F',
                    pointRadius: 8
                }, {
                    label: 'Optimistic Scenario',
                    data: [5, 15, 50],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    borderWidth: 4,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: '#1FB8CD',
                    pointBorderColor: '#1FB8CD',
                    pointRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': $' + context.parsed.y + 'M';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 55,
                        ticks: {
                            callback: function(value) {
                                return '$' + value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    // Animation Effects
    startCounterAnimations() {
        const counters = document.querySelectorAll('[data-counter]');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-counter'));
            this.animateCounter(counter, target);
        });
    }

    animateCounter(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();
        const suffix = element.textContent.replace(/[0-9]/g, '');
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (target - start) * this.easeOutCubic(progress));
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    triggerSlideAnimations(slideNumber) {
        // Trigger specific animations based on slide number
        switch(slideNumber) {
            case 2:
                // Executive Summary - animate counters
                setTimeout(() => this.startCounterAnimations(), 300);
                break;
            case 3:
                // Market Growth - animate chart
                if (this.charts.marketGrowth) {
                    this.charts.marketGrowth.update('active');
                }
                break;
            case 4:
                // Segmentation - animate chart
                if (this.charts.segmentation) {
                    this.charts.segmentation.update('active');
                }
                break;
            case 5:
                // Competitive - animate chart and advantages
                if (this.charts.competitive) {
                    this.charts.competitive.update('active');
                }
                this.animateAdvantages();
                break;
            case 7:
                // Partnership - animate scatter plot
                if (this.charts.partnership) {
                    this.charts.partnership.update('active');
                }
                break;
            case 8:
                // Social Media - animate pie chart
                if (this.charts.socialMedia) {
                    this.charts.socialMedia.update('active');
                }
                break;
            case 9:
                // Timeline - animate timeline chart
                if (this.charts.timeline) {
                    this.charts.timeline.update('active');
                }
                break;
            case 10:
                // Revenue - animate dual line chart
                if (this.charts.revenue) {
                    this.charts.revenue.update('active');
                }
                break;
        }
    }

    animateAdvantages() {
        const advantages = document.querySelectorAll('.advantage-item');
        advantages.forEach((advantage, index) => {
            advantage.style.opacity = '0';
            advantage.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                advantage.style.transition = 'all 0.5s ease';
                advantage.style.opacity = '1';
                advantage.style.transform = 'translateX(0)';
            }, index * 200 + 300);
        });
    }

    // Public API for external control
    getCurrentSlide() {
        return this.currentSlide;
    }

    getTotalSlides() {
        return this.totalSlides;
    }

    isFirstSlide() {
        return this.currentSlide === 1;
    }

    isLastSlide() {
        return this.currentSlide === this.totalSlides;
    }
}

// Initialize slideshow when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const slideshow = new CPSSlideshow();
    
    // Make slideshow globally accessible for debugging
    window.cpsSlideshow = slideshow;
    
    // Add resize handler for charts
    window.addEventListener('resize', () => {
        Object.values(slideshow.charts).forEach(chart => {
            if (chart && typeof chart.resize === 'function') {
                chart.resize();
            }
        });
    });
    
    // Handle fullscreen changes
    document.addEventListener('fullscreenchange', () => {
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        if (fullscreenBtn) {
            if (document.fullscreenElement) {
                fullscreenBtn.textContent = '⛶';
            } else {
                fullscreenBtn.textContent = '⛶';
            }
        }
    });

    console.log('CPS Slideshow initialized successfully');
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CPSSlideshow;
}

// Additional utility functions
const SlideshowUtils = {
    // Auto-advance slideshow
    startAutoAdvance(intervalMs = 30000) {
        return setInterval(() => {
            if (window.cpsSlideshow && !window.cpsSlideshow.isLastSlide()) {
                window.cpsSlideshow.nextSlide();
            }
        }, intervalMs);
    },

    // Stop auto-advance
    stopAutoAdvance(intervalId) {
        if (intervalId) {
            clearInterval(intervalId);
        }
    },

    // Export slide data
    exportSlideData() {
        if (window.cpsSlideshow) {
            const slideData = {
                currentSlide: window.cpsSlideshow.getCurrentSlide(),
                totalSlides: window.cpsSlideshow.getTotalSlides(),
                timestamp: new Date().toISOString()
            };
            console.log('Slide data:', slideData);
            return slideData;
        }
    },

    // Print presentation
    printPresentation() {
        window.print();
    }
};