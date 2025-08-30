// Enterprise AI-Ready Kernel - Fixed Interactive Application

class EnterpriseAIKernel {
    constructor() {
        this.currentTab = 'overview';
        this.theme = this.detectPreferredTheme();
        this.currentLanguage = 'en';
        this.wsSimulation = null;
        this.metricsInterval = null;
        this.notificationInterval = null;
        this.charts = {};
        
        // Mock data for simulations
        this.mockData = {
            metrics: {
                cpu: [65, 72, 68, 75, 71, 69, 73, 70, 68, 74],
                memory: [78, 82, 79, 85, 83, 81, 86, 84, 82, 88],
                responseTime: [85, 92, 78, 105, 89, 96, 83, 102, 88, 94],
                errorRate: [0.2, 0.1, 0.3, 0.2, 0.1, 0.4, 0.2, 0.3, 0.1, 0.2]
            },
            notifications: [
                { type: 'info', icon: 'ℹ️', title: 'New user registered', message: 'User john.doe@company.com joined Pro plan' },
                { type: 'success', icon: '✅', title: 'Payment processed successfully', message: '$297 monthly subscription renewed' },
                { type: 'warning', icon: '⚠️', title: 'API rate limit approaching', message: 'OpenAI usage at 85% of monthly quota' },
                { type: 'error', icon: '❌', title: 'Deployment failed', message: 'Production deployment to AWS ECS failed' },
                { type: 'info', icon: '🚀', title: 'New feature deployed', message: 'Multi-modal AI endpoints now available' }
            ]
        };

        // i18n translations
        this.translations = {
            en: {
                'hero.title': 'Enterprise AI-Ready Full-Stack Kernel',
                'hero.subtitle': 'Production-grade, modular platform that eliminates redundant setup. Built with PNPM, enhanced security, and enterprise monitoring.',
                'pnpm.title': 'Why PNPM Over NPM?',
                'welcome': 'Welcome to Enterprise AI Kernel',
                'description': 'Build production-grade AI applications with our comprehensive platform.'
            },
            es: {
                'hero.title': 'Kernel Full-Stack AI Empresarial',
                'hero.subtitle': 'Plataforma modular de grado empresarial que elimina la configuración redundante. Construido con PNPM, seguridad mejorada y monitoreo empresarial.',
                'pnpm.title': '¿Por qué PNPM sobre NPM?',
                'welcome': 'Bienvenido al Kernel AI Empresarial',
                'description': 'Construye aplicaciones AI de grado empresarial con nuestra plataforma integral.'
            },
            fr: {
                'hero.title': 'Kernel Full-Stack IA d\'Entreprise',
                'hero.subtitle': 'Plateforme modulaire de niveau entreprise qui élimine la configuration redondante. Construit avec PNPM, sécurité renforcée et surveillance d\'entreprise.',
                'pnpm.title': 'Pourquoi PNPM plutôt que NPM?',
                'welcome': 'Bienvenue au Kernel IA d\'Entreprise',
                'description': 'Construisez des applications IA de niveau entreprise avec notre plateforme complète.'
            },
            de: {
                'hero.title': 'Enterprise AI-Ready Full-Stack Kernel',
                'hero.subtitle': 'Unternehmenstaugliche, modulare Plattform, die redundante Einrichtung eliminiert. Erstellt mit PNPM, verbesserter Sicherheit und Enterprise-Monitoring.',
                'pnpm.title': 'Warum PNPM statt NPM?',
                'welcome': 'Willkommen zum Enterprise AI Kernel',
                'description': 'Erstellen Sie unternehmenstaugliche AI-Anwendungen mit unserer umfassenden Plattform.'
            },
            zh: {
                'hero.title': '企业级AI就绪全栈内核',
                'hero.subtitle': '生产级模块化平台，消除冗余设置。使用PNPM构建，增强安全性和企业级监控。',
                'pnpm.title': '为什么选择PNPM而不是NPM？',
                'welcome': '欢迎使用企业级AI内核',
                'description': '使用我们的综合平台构建生产级AI应用程序。'
            }
        };

        this.init();
    }

    init() {
        console.log('Initializing Enterprise AI Kernel...');
        this.setupEventListeners();
        this.applyTheme();
        this.showTab(this.currentTab);
        this.initializeAnimations();
        this.startSimulations();
        this.calculateROI();
        this.initializeCharts();
        console.log('Application initialized successfully');
    }

    detectPreferredTheme() {
        const stored = localStorage.getItem('ai-kernel-theme');
        if (stored) return stored;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Tab navigation - Fixed with proper event delegation
        document.querySelectorAll('.nav__tab').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = e.target.getAttribute('data-tab');
                console.log('Tab clicked:', tabId);
                if (tabId) {
                    this.showTab(tabId);
                }
            });
        });

        // Theme toggle - Fixed implementation
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTheme();
            });
        }

        // Language selector - Fixed implementation
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                console.log('Language changed to:', e.target.value);
                this.changeLanguage(e.target.value);
            });
        }

        // ROI Calculator inputs - Fixed visual feedback
        ['teamSize', 'devSalary', 'timeSaved'].forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', (e) => {
                    // Add visual feedback
                    e.target.style.borderColor = 'var(--color-primary)';
                    setTimeout(() => {
                        e.target.style.borderColor = '';
                    }, 300);
                    this.calculateROI();
                });
            }
        });

        // Copy buttons
        document.querySelectorAll('.copy-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const codeId = e.target.getAttribute('data-copy');
                this.copyToClipboard(codeId, e.target);
            });
        });

        // Platform selection
        document.querySelectorAll('.platform-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const platform = e.currentTarget.getAttribute('data-platform');
                this.selectPlatform(platform);
            });
        });

        // Config tabs
        document.querySelectorAll('.config-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const configType = e.target.getAttribute('data-config');
                this.showConfigTab(configType);
            });
        });

        // Capability tabs
        document.querySelectorAll('.capability-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const capability = e.target.getAttribute('data-capability');
                this.showCapability(capability);
            });
        });

        // Language switcher in i18n demo
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.updateI18nDemo(lang);
            });
        });

        // Notification simulation - Fixed missing button
        const simulateBtn = document.getElementById('simulateNotification');
        if (simulateBtn) {
            simulateBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.simulateNotification();
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));

        // Window events
        window.addEventListener('resize', () => this.handleResize());
        window.addEventListener('popstate', () => this.handlePopState());
        
        console.log('Event listeners setup complete');
    }

    applyTheme() {
        console.log('Applying theme:', this.theme);
        document.documentElement.setAttribute('data-color-scheme', this.theme);
        document.body.setAttribute('data-theme', this.theme);
        
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.theme === 'dark' ? '☀️' : '🌙';
        }
        localStorage.setItem('ai-kernel-theme', this.theme);
    }

    toggleTheme() {
        console.log('Toggling theme from', this.theme);
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.applyTheme();
        
        // Smooth transition with visual feedback
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        document.documentElement.style.transition = 'background-color 0.5s ease';
        
        setTimeout(() => {
            document.body.style.transition = '';
            document.documentElement.style.transition = '';
        }, 500);
        
        console.log('Theme changed to:', this.theme);
    }

    changeLanguage(lang) {
        console.log('Changing language to:', lang);
        this.currentLanguage = lang;
        this.updateTranslations();
        localStorage.setItem('ai-kernel-language', lang);
        
        // Visual feedback for language change
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.style.borderColor = 'var(--color-success)';
            setTimeout(() => {
                languageSelect.style.borderColor = '';
            }, 1000);
        }
    }

    updateTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.translations[this.currentLanguage]?.[key];
            if (translation) {
                element.textContent = translation;
            }
        });
    }

    showTab(tabId) {
        console.log('Showing tab:', tabId);
        
        // Hide all tab contents with fade out
        document.querySelectorAll('.tab-content').forEach(content => {
            if (content.classList.contains('tab-content--active')) {
                content.style.opacity = '0';
                setTimeout(() => {
                    content.classList.remove('tab-content--active');
                }, 150);
            }
        });

        // Remove active class from all tabs
        document.querySelectorAll('.nav__tab').forEach(tab => {
            tab.classList.remove('nav__tab--active');
        });

        // Show selected tab content with fade in
        setTimeout(() => {
            const selectedContent = document.getElementById(tabId);
            if (selectedContent) {
                selectedContent.classList.add('tab-content--active');
                selectedContent.style.opacity = '0';
                selectedContent.style.transform = 'translateY(10px)';
                
                // Trigger reflow
                selectedContent.offsetHeight;
                
                selectedContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                selectedContent.style.opacity = '1';
                selectedContent.style.transform = 'translateY(0)';
                
                setTimeout(() => {
                    selectedContent.style.transition = '';
                    selectedContent.style.transform = '';
                }, 300);
                
                console.log('Tab content shown:', tabId);
            } else {
                console.error('Tab content not found for:', tabId);
            }
        }, 150);

        // Add active class to selected tab
        const selectedTab = document.querySelector(`[data-tab="${tabId}"]`);
        if (selectedTab) {
            selectedTab.classList.add('nav__tab--active');
        }

        this.currentTab = tabId;
        
        // Update URL
        if (history.pushState) {
            history.pushState(null, null, `#${tabId}`);
        }

        // Initialize tab-specific features
        setTimeout(() => {
            this.initializeTabFeatures(tabId);
        }, 200);
    }

    initializeTabFeatures(tabId) {
        console.log('Initializing features for tab:', tabId);
        
        switch(tabId) {
            case 'overview':
                this.animatePerformanceBars();
                this.animateArchitectureCards();
                break;
            case 'frontend':
                this.animateWorkspaceNodes();
                this.updateBenchmarkCharts();
                break;
            case 'backend':
                this.updateProviderMetrics();
                break;
            case 'security':
                this.animateSecurityMetrics();
                break;
            case 'monitoring':
                this.updateLiveMetrics();
                break;
            case 'devops':
                this.animatePipelineStatus();
                break;
            case 'realtime':
                this.startWebSocketSimulation();
                break;
            case 'deployment':
                this.updateCostComparison();
                break;
        }
    }

    // ROI Calculator - Enhanced with visual feedback
    calculateROI() {
        const teamSize = parseInt(document.getElementById('teamSize')?.value || 5);
        const devSalary = parseInt(document.getElementById('devSalary')?.value || 120000);
        const timeSaved = parseInt(document.getElementById('timeSaved')?.value || 160);
        
        const hourlyRate = devSalary / (52 * 40); // Annual to hourly
        const totalSavings = teamSize * timeSaved * hourlyRate;
        const paybackWeeks = (997 * 12) / (totalSavings / 52); // Assuming enterprise plan
        
        const totalSavingsEl = document.getElementById('totalSavings');
        const paybackTimeEl = document.getElementById('paybackTime');
        
        if (totalSavingsEl) {
            const newValue = `$${Math.round(totalSavings).toLocaleString()}`;
            if (totalSavingsEl.textContent !== newValue) {
                totalSavingsEl.style.transform = 'scale(1.1)';
                totalSavingsEl.style.color = 'var(--color-success)';
                totalSavingsEl.textContent = newValue;
                
                setTimeout(() => {
                    totalSavingsEl.style.transform = 'scale(1)';
                    totalSavingsEl.style.color = '';
                }, 300);
            }
        }
        
        if (paybackTimeEl) {
            const newValue = `${paybackWeeks.toFixed(1)} weeks`;
            if (paybackTimeEl.textContent !== newValue) {
                paybackTimeEl.style.transform = 'scale(1.1)';
                paybackTimeEl.style.color = 'var(--color-success)';
                paybackTimeEl.textContent = newValue;
                
                setTimeout(() => {
                    paybackTimeEl.style.transform = 'scale(1)';
                    paybackTimeEl.style.color = '';
                }, 300);
            }
        }
    }

    // Performance Bars Animation - Enhanced
    animatePerformanceBars() {
        setTimeout(() => {
            document.querySelectorAll('.bar-fill').forEach((bar, index) => {
                const width = bar.style.width;
                bar.style.width = '0%';
                bar.style.transition = 'width 1.5s ease-out';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100 + (index * 100));
            });

            document.querySelectorAll('.storage-bar').forEach((bar, index) => {
                const width = bar.style.width;
                bar.style.width = '0%';
                bar.style.transition = 'width 1.5s ease-out';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200 + (index * 100));
            });
        }, 300);
    }

    // Architecture Cards Animation - Enhanced
    animateArchitectureCards() {
        const cards = document.querySelectorAll('.arch-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.95)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
        });
    }

    // Workspace Animation - Enhanced
    animateWorkspaceNodes() {
        const nodes = document.querySelectorAll('.workspace-node');
        nodes.forEach((node, index) => {
            node.style.opacity = '0';
            node.style.transform = 'scale(0.8) rotate(-5deg)';
            
            setTimeout(() => {
                node.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                node.style.opacity = '1';
                node.style.transform = 'scale(1) rotate(0deg)';
            }, index * 100);
        });
    }

    // Benchmark Charts - Enhanced
    updateBenchmarkCharts() {
        const bars = document.querySelectorAll('.chart-bar');
        bars.forEach((bar, index) => {
            const height = bar.style.height;
            bar.style.height = '0%';
            bar.style.transition = 'height 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                bar.style.height = height;
            }, 200 + (index * 100));
        });
    }

    // Provider Metrics Update - Enhanced
    updateProviderMetrics() {
        const providers = document.querySelectorAll('.provider-status-card');
        providers.forEach((provider, index) => {
            setTimeout(() => {
                const latencyEl = provider.querySelector('.metric-value');
                if (latencyEl && latencyEl.textContent.includes('ms')) {
                    const currentLatency = parseInt(latencyEl.textContent);
                    const variation = Math.floor(Math.random() * 20) - 10;
                    const newLatency = Math.max(50, currentLatency + variation);
                    
                    latencyEl.style.transition = 'all 0.3s ease';
                    latencyEl.style.transform = 'scale(1.1)';
                    latencyEl.style.color = 'var(--color-primary)';
                    latencyEl.textContent = `${newLatency}ms`;
                    
                    setTimeout(() => {
                        latencyEl.style.transform = 'scale(1)';
                        latencyEl.style.color = '';
                    }, 300);
                }
                
                provider.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    provider.style.transform = 'scale(1)';
                }, 150);
            }, index * 200);
        });
    }

    // Security Metrics Animation - Enhanced
    animateSecurityMetrics() {
        const metrics = document.querySelectorAll('.security-metric');
        metrics.forEach((metric, index) => {
            metric.style.opacity = '0';
            metric.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                metric.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                metric.style.opacity = '1';
                metric.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }

    // Live Metrics Simulation - Enhanced
    updateLiveMetrics() {
        const updateMetric = (selector, values, suffix = '%') => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                let index = 0;
                const interval = setInterval(() => {
                    if (index >= values.length) {
                        clearInterval(interval);
                        return;
                    }
                    
                    element.style.transition = 'all 0.3s ease';
                    element.style.transform = 'scale(1.05)';
                    element.style.color = 'var(--color-primary)';
                    element.textContent = values[index] + suffix;
                    
                    setTimeout(() => {
                        element.style.transform = 'scale(1)';
                        element.style.color = '';
                    }, 300);
                    
                    index++;
                }, 1000);
            });
        };

        // Simulate real-time updates with enhanced visual feedback
        setTimeout(() => {
            const metricCards = document.querySelectorAll('.metric-card');
            metricCards.forEach((card, index) => {
                const valueEl = card.querySelector('.metric-value');
                if (valueEl) {
                    setTimeout(() => {
                        const currentValue = parseFloat(valueEl.textContent);
                        const variance = (Math.random() * 10) - 5;
                        const newValue = Math.max(0, currentValue + variance);
                        const suffix = valueEl.textContent.includes('%') ? '%' : (valueEl.textContent.includes('ms') ? 'ms' : '');
                        
                        valueEl.style.transition = 'all 0.4s ease';
                        valueEl.style.transform = 'scale(1.1)';
                        valueEl.textContent = newValue.toFixed(suffix === 'ms' ? 0 : 1) + suffix;
                        
                        setTimeout(() => {
                            valueEl.style.transform = 'scale(1)';
                        }, 400);
                    }, index * 500);
                }
            });
        }, 500);
    }

    // Pipeline Animation - Enhanced
    animatePipelineStatus() {
        const stages = document.querySelectorAll('.pipeline-stage');
        stages.forEach((stage, index) => {
            stage.style.opacity = '0';
            stage.style.transform = 'translateY(20px) scale(0.9)';
            
            setTimeout(() => {
                stage.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                stage.style.opacity = '1';
                stage.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        });
    }

    // WebSocket Simulation - Enhanced with visual feedback
    startWebSocketSimulation() {
        if (this.wsSimulation) return;
        
        const latencyEl = document.getElementById('wsLatency');
        const messagesEl = document.getElementById('wsMessages');
        let messageCount = 1247;
        
        this.wsSimulation = setInterval(() => {
            // Simulate latency changes with visual feedback
            if (latencyEl) {
                const latency = Math.floor(Math.random() * 50) + 15;
                latencyEl.style.transition = 'all 0.3s ease';
                latencyEl.style.color = 'var(--color-success)';
                latencyEl.textContent = `${latency}ms`;
                
                setTimeout(() => {
                    latencyEl.style.color = '';
                }, 300);
            }
            
            // Simulate message count with visual feedback
            if (messagesEl) {
                messageCount += Math.floor(Math.random() * 3);
                messagesEl.style.transition = 'all 0.3s ease';
                messagesEl.style.transform = 'scale(1.05)';
                messagesEl.textContent = messageCount.toLocaleString();
                
                setTimeout(() => {
                    messagesEl.style.transform = 'scale(1)';
                }, 300);
            }
        }, 2000);
    }

    // Notification Simulation - Enhanced with proper button handling
    simulateNotification() {
        const notifications = this.mockData.notifications;
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        
        console.log('Simulating notification:', randomNotification.title);
        this.addNotification(randomNotification);
        
        // Visual feedback for button
        const button = document.getElementById('simulateNotification');
        if (button) {
            button.style.transform = 'scale(0.95)';
            button.style.background = 'var(--color-success)';
            button.textContent = 'Event Sent!';
            
            setTimeout(() => {
                button.style.transform = 'scale(1)';
                button.style.background = '';
                button.textContent = 'Simulate Event';
            }, 1000);
        }
    }

    addNotification(notification) {
        const notificationsList = document.getElementById('notificationsList');
        if (!notificationsList) return;
        
        const notificationEl = document.createElement('div');
        notificationEl.className = `notification-item notification-item--${notification.type}`;
        notificationEl.innerHTML = `
            <div class="notification-icon">${notification.icon}</div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-time">Just now</div>
            </div>
        `;
        
        // Add with enhanced animation
        notificationEl.style.opacity = '0';
        notificationEl.style.transform = 'translateX(-100%) scale(0.9)';
        notificationsList.insertBefore(notificationEl, notificationsList.firstChild);
        
        setTimeout(() => {
            notificationEl.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            notificationEl.style.opacity = '1';
            notificationEl.style.transform = 'translateX(0) scale(1)';
        }, 50);
        
        // Highlight briefly
        setTimeout(() => {
            notificationEl.style.background = 'rgba(var(--color-primary-rgb, 33, 128, 141), 0.1)';
            setTimeout(() => {
                notificationEl.style.background = '';
            }, 1000);
        }, 400);
        
        // Remove oldest if more than 5
        const items = notificationsList.querySelectorAll('.notification-item');
        if (items.length > 5) {
            const oldItem = items[items.length - 1];
            oldItem.style.opacity = '0';
            oldItem.style.transform = 'translateX(100%)';
            setTimeout(() => oldItem.remove(), 300);
        }
    }

    // Platform Selection - Enhanced
    selectPlatform(platform) {
        console.log('Selecting platform:', platform);
        
        document.querySelectorAll('.platform-option').forEach(option => {
            option.classList.remove('platform-option--selected');
            option.style.transform = 'scale(1)';
        });
        
        const selectedOption = document.querySelector(`[data-platform="${platform}"]`);
        if (selectedOption) {
            selectedOption.classList.add('platform-option--selected');
            selectedOption.style.transform = 'scale(1.02)';
            
            // Brief highlight animation
            selectedOption.style.boxShadow = '0 0 20px rgba(var(--color-primary-rgb, 33, 128, 141), 0.3)';
            setTimeout(() => {
                selectedOption.style.boxShadow = '';
            }, 1000);
        }
        
        this.updatePlatformConfig(platform);
    }

    updatePlatformConfig(platform) {
        console.log(`Updated configuration for platform: ${platform}`);
        // Enhanced visual feedback could be added here
    }

    // Config Tabs - Enhanced
    showConfigTab(configType) {
        document.querySelectorAll('.config-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelectorAll('.config-panel').forEach(panel => {
            panel.classList.remove('active');
            panel.style.opacity = '0';
        });
        
        const selectedTab = document.querySelector(`[data-config="${configType}"]`);
        const selectedPanel = document.getElementById(`${configType}-config-panel`);
        
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        if (selectedPanel) {
            setTimeout(() => {
                selectedPanel.classList.add('active');
                selectedPanel.style.transition = 'opacity 0.3s ease';
                selectedPanel.style.opacity = '1';
            }, 100);
        }
    }

    // Multimodal Capabilities - Enhanced
    showCapability(capability) {
        document.querySelectorAll('.capability-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelectorAll('.capability-panel').forEach(panel => {
            panel.classList.remove('active');
            panel.style.opacity = '0';
        });
        
        const selectedTab = document.querySelector(`[data-capability="${capability}"]`);
        const selectedPanel = document.getElementById(`${capability}-panel`);
        
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        if (selectedPanel) {
            setTimeout(() => {
                selectedPanel.classList.add('active');
                selectedPanel.style.transition = 'opacity 0.3s ease';
                selectedPanel.style.opacity = '1';
            }, 100);
        }
    }

    // i18n Demo Update - Enhanced
    updateI18nDemo(lang) {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const selectedBtn = document.querySelector(`[data-lang="${lang}"]`);
        if (selectedBtn) {
            selectedBtn.classList.add('active');
        }
        
        // Update demo text with enhanced animation
        const translations = {
            en: {
                welcome: 'Welcome to Enterprise AI Kernel',
                description: 'Build production-grade AI applications with our comprehensive platform.'
            },
            es: {
                welcome: 'Bienvenido al Kernel AI Empresarial',
                description: 'Construye aplicaciones AI de grado empresarial con nuestra plataforma integral.'
            },
            fr: {
                welcome: 'Bienvenue au Kernel IA d\'Entreprise',
                description: 'Construisez des applications IA de niveau entreprise avec notre plateforme complète.'
            },
            de: {
                welcome: 'Willkommen zum Enterprise AI Kernel',
                description: 'Erstellen Sie unternehmenstaugliche AI-Anwendungen mit unserer umfassenden Plattform.'
            }
        };
        
        const demoTexts = translations[lang];
        if (demoTexts) {
            document.querySelectorAll('.i18n-text').forEach(text => {
                const key = text.getAttribute('data-key');
                if (demoTexts[key]) {
                    text.style.transition = 'all 0.3s ease';
                    text.style.opacity = '0';
                    text.style.transform = 'translateY(-10px)';
                    
                    setTimeout(() => {
                        text.textContent = demoTexts[key];
                        text.style.opacity = '1';
                        text.style.transform = 'translateY(0)';
                    }, 150);
                }
            });
        }
    }

    // Cost Comparison Update - Enhanced
    updateCostComparison() {
        const costCells = document.querySelectorAll('.cost-row .cost-cell');
        costCells.forEach((cell, index) => {
            cell.style.opacity = '0';
            cell.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                cell.style.transition = 'all 0.4s ease';
                cell.style.opacity = '1';
                cell.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    // Copy to Clipboard - Enhanced
    async copyToClipboard(codeId, button) {
        const codeElement = document.getElementById(codeId);
        if (!codeElement) return;
        
        const text = codeElement.textContent;
        
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                // Fallback
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
            }
            
            this.showCopySuccess(button);
        } catch (err) {
            this.showCopyError(button);
        }
    }

    showCopySuccess(button) {
        const originalText = button.textContent;
        button.style.transition = 'all 0.3s ease';
        button.style.transform = 'scale(0.95)';
        button.textContent = 'Copied!';
        button.style.background = 'var(--color-success)';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.textContent = originalText;
            button.style.background = 'var(--color-primary)';
        }, 2000);
    }

    showCopyError(button) {
        const originalText = button.textContent;
        button.style.transition = 'all 0.3s ease';
        button.style.transform = 'scale(0.95)';
        button.textContent = 'Error!';
        button.style.background = 'var(--color-error)';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.textContent = originalText;
            button.style.background = 'var(--color-primary)';
        }, 2000);
    }

    // Chart Initialization - Enhanced
    initializeCharts() {
        // Simple canvas-based charts for metrics
        this.initMiniChart('cpuChart', this.mockData.metrics.cpu, '#1FB8CD');
        this.initMiniChart('memoryChart', this.mockData.metrics.memory, '#FFC185');
        this.initMiniChart('responseChart', this.mockData.metrics.responseTime, '#B4413C');
        this.initMiniChart('errorChart', this.mockData.metrics.errorRate.map(x => x * 100), '#DB4545');
    }

    initMiniChart(canvasId, data, color) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width = canvas.offsetWidth * 2; // High DPI
        const height = canvas.height = canvas.offsetHeight * 2;
        ctx.scale(2, 2);
        
        const displayWidth = canvas.offsetWidth;
        const displayHeight = canvas.offsetHeight;
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.fillStyle = color + '20';
        
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        
        // Animated drawing
        let progress = 0;
        const animate = () => {
            ctx.clearRect(0, 0, displayWidth, displayHeight);
            
            const currentData = data.slice(0, Math.ceil(data.length * progress));
            
            if (currentData.length > 1) {
                ctx.beginPath();
                ctx.moveTo(0, displayHeight);
                
                currentData.forEach((value, index) => {
                    const x = (index / (data.length - 1)) * displayWidth;
                    const y = displayHeight - ((value - min) / range) * (displayHeight - 20) - 10;
                    
                    if (index === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                });
                
                ctx.lineTo((currentData.length - 1) / (data.length - 1) * displayWidth, displayHeight);
                ctx.lineTo(0, displayHeight);
                ctx.closePath();
                ctx.fill();
                
                // Draw line
                ctx.beginPath();
                currentData.forEach((value, index) => {
                    const x = (index / (data.length - 1)) * displayWidth;
                    const y = displayHeight - ((value - min) / range) * (displayHeight - 20) - 10;
                    
                    if (index === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                });
                ctx.stroke();
            }
            
            progress += 0.02;
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        setTimeout(() => animate(), 500);
    }

    // Animations and Simulations - Enhanced
    initializeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    
                    // Enhanced animations for specific elements
                    if (entry.target.classList.contains('arch-card')) {
                        entry.target.style.animationDelay = `${Array.from(entry.target.parentNode.children).indexOf(entry.target) * 0.1}s`;
                    }
                }
            });
        }, observerOptions);
        
        // Observe cards and metrics
        document.querySelectorAll('.arch-card, .metric-card, .quality-card, .env-card, .dashboard-widget').forEach(card => {
            observer.observe(card);
        });
    }

    startSimulations() {
        this.startMetricsSimulation();
        this.startNotificationSimulation();
    }

    startMetricsSimulation() {
        if (this.metricsInterval) return;
        
        this.metricsInterval = setInterval(() => {
            this.updateRandomMetrics();
        }, 5000);
    }

    startNotificationSimulation() {
        if (this.notificationInterval) return;
        
        this.notificationInterval = setInterval(() => {
            if (this.currentTab === 'realtime' && Math.random() < 0.3) {
                this.simulateNotification();
            }
        }, 8000);
    }

    updateRandomMetrics() {
        const metrics = document.querySelectorAll('.metric-value');
        metrics.forEach(metric => {
            if (metric.textContent.includes('ms')) {
                const current = parseInt(metric.textContent);
                const variance = Math.floor(Math.random() * 20) - 10;
                const newValue = Math.max(50, current + variance);
                
                metric.style.transition = 'all 0.3s ease';
                metric.style.color = 'var(--color-primary)';
                metric.textContent = `${newValue}ms`;
                
                setTimeout(() => {
                    metric.style.color = '';
                }, 300);
            }
        });
    }

    // Event Handlers - Enhanced
    handleKeyboardShortcuts(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    this.showTab('overview');
                    break;
                case '2':
                    e.preventDefault();
                    this.showTab('frontend');
                    break;
                case '3':
                    e.preventDefault();
                    this.showTab('backend');
                    break;
                case '4':
                    e.preventDefault();
                    this.showTab('security');
                    break;
                case '5':
                    e.preventDefault();
                    this.showTab('monitoring');
                    break;
                case 'd':
                    e.preventDefault();
                    this.toggleTheme();
                    break;
            }
        }
        
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.remove();
            });
        }
    }

    handleResize() {
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
        
        if (window.innerWidth < 768) {
            document.body.classList.add('mobile');
        } else {
            document.body.classList.remove('mobile');
        }
    }

    handlePopState() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            this.showTab(hash);
        } else {
            this.showTab('overview');
        }
    }

    // Cleanup - Enhanced
    destroy() {
        console.log('Cleaning up application...');
        if (this.wsSimulation) clearInterval(this.wsSimulation);
        if (this.metricsInterval) clearInterval(this.metricsInterval);
        if (this.notificationInterval) clearInterval(this.notificationInterval);
    }
}

// Global utilities - Enhanced
window.utils = {
    formatNumber: (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    },
    
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    },
    
    formatDate: (date) => {
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },
    
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Initialize the application - Enhanced
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing application...');
    window.app = new EnterpriseAIKernel();
    
    // Handle initial URL hash
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        app.showTab(hash);
    }
    
    // Initialize stored preferences
    const storedLanguage = localStorage.getItem('ai-kernel-language');
    if (storedLanguage) {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = storedLanguage;
            app.changeLanguage(storedLanguage);
        }
    }
    
    console.log('Application initialization complete');
});

// Enhanced cleanup and performance monitoring
window.addEventListener('beforeunload', () => {
    if (window.app) {
        window.app.destroy();
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (window.app && window.app.metricsInterval) {
            clearInterval(window.app.metricsInterval);
            window.app.metricsInterval = null;
        }
    } else {
        if (window.app) {
            window.app.startMetricsSimulation();
        }
    }
});

window.addEventListener('online', () => {
    document.querySelectorAll('.connection-dot').forEach(dot => {
        dot.classList.add('connection-dot--connected');
    });
});

window.addEventListener('offline', () => {
    document.querySelectorAll('.connection-dot').forEach(dot => {
        dot.classList.remove('connection-dot--connected');
    });
});

if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Performance:', {
                loadTime: perfData.loadEventEnd - perfData.loadEventStart,
                domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                firstPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-paint')?.startTime
            });
        }, 0);
    });
}