// Floating Labels & Enhanced Form Animations
class FloatingLabelManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupFloatingLabels();
        this.setupFormValidation();
        this.setupFormAnimations();
        this.setupFormSubmission();
    }

    setupFloatingLabels() {
        // Auto-create floating labels for existing form controls
        const formControls = document.querySelectorAll('.form-control, .form-select');
        
        formControls.forEach(control => {
            if (!control.closest('.floating-label-group')) {
                this.createFloatingLabel(control);
            }
        });

        // Handle dynamic form controls
        this.observeFormChanges();
    }

    createFloatingLabel(control) {
        const label = control.previousElementSibling;
        if (!label || !label.classList.contains('form-label')) return;

        // Create floating label group
        const group = document.createElement('div');
        group.className = 'floating-label-group';
        
        // Create floating label
        const floatingLabel = document.createElement('label');
        floatingLabel.className = 'floating-label';
        floatingLabel.textContent = label.textContent;
        
        // Move control to group
        control.parentNode.insertBefore(group, control);
        group.appendChild(control);
        group.appendChild(floatingLabel);
        
        // Remove original label
        label.remove();
        
        // Add placeholder for floating label functionality
        if (!control.placeholder) {
            control.placeholder = ' ';
        }
    }

    observeFormChanges() {
        // Observe for new form controls
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        const newControls = node.querySelectorAll ? 
                            node.querySelectorAll('.form-control, .form-select') : 
                            (node.classList && node.classList.contains('form-control') ? [node] : []);
                        
                        newControls.forEach(control => {
                            if (!control.closest('.floating-label-group')) {
                                this.createFloatingLabel(control);
                            }
                        });
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    setupFormValidation() {
        // Real-time validation with animations
        const formControls = document.querySelectorAll('.floating-label-group .form-control');
        
        formControls.forEach(control => {
            control.addEventListener('blur', () => {
                this.validateField(control);
            });
            
            control.addEventListener('input', () => {
                this.validateField(control);
            });
        });
    }

    validateField(control) {
        const isValid = control.checkValidity();
        const hasValue = control.value.trim() !== '';
        
        // Remove existing validation classes
        control.classList.remove('is-valid', 'is-invalid');
        
        if (hasValue) {
            if (isValid) {
                control.classList.add('is-valid');
                this.showSuccessAnimation(control);
            } else {
                control.classList.add('is-invalid');
                this.showErrorAnimation(control);
            }
        }
    }

    showSuccessAnimation(control) {
        const label = control.nextElementSibling;
        if (label && label.classList.contains('floating-label')) {
            label.style.color = '#198754';
            setTimeout(() => {
                label.style.color = '';
            }, 2000);
        }
    }

    showErrorAnimation(control) {
        const label = control.nextElementSibling;
        if (label && label.classList.contains('floating-label')) {
            label.style.color = '#dc3545';
        }
    }

    setupFormAnimations() {
        // Enhanced focus animations
        const floatingGroups = document.querySelectorAll('.floating-label-group');
        
        floatingGroups.forEach(group => {
            const control = group.querySelector('.form-control, .form-select');
            const label = group.querySelector('.floating-label');
            
            if (control && label) {
                control.addEventListener('focus', () => {
                    this.animateFocus(group, control, label);
                });
                
                control.addEventListener('blur', () => {
                    this.animateBlur(group, control, label);
                });
            }
        });
    }

    animateFocus(group, control, label) {
        // Add focus animation
        group.style.transform = 'translateY(-2px)';
        
        // Animate label
        label.style.transform = 'translateY(-1.5rem) scale(0.85)';
        label.style.color = '#667eea';
        label.style.fontWeight = '600';
        
        // Add ripple effect
        this.createRippleEffect(control);
    }

    animateBlur(group, control, label) {
        // Remove focus animation
        group.style.transform = '';
        
        // Reset label if no value
        if (!control.value.trim()) {
            label.style.transform = '';
            label.style.color = '';
            label.style.fontWeight = '';
        }
    }

    createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            width: 20px;
            height: 20px;
            top: 50%;
            left: 50%;
            margin: -10px 0 0 -10px;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    setupFormSubmission() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                this.handleFormSubmission(e, form);
            });
        });
    }

    handleFormSubmission(e, form) {
        e.preventDefault();
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
        if (submitBtn) {
            submitBtn.classList.add('form-loading');
            submitBtn.disabled = true;
        }
        
        // Simulate form submission
        setTimeout(() => {
            this.showFormSuccess(form);
            
            if (submitBtn) {
                submitBtn.classList.remove('form-loading');
                submitBtn.disabled = false;
            }
        }, 2000);
    }

    showFormSuccess(form) {
        // Create success message
        const successMsg = document.createElement('div');
        successMsg.className = 'form-success-message';
        successMsg.innerHTML = `
            <div class="alert alert-success d-flex align-items-center" role="alert">
                <i class="fas fa-check-circle me-2"></i>
                <div>Form submitted successfully!</div>
            </div>
        `;
        
        form.appendChild(successMsg);
        
        // Animate success message
        setTimeout(() => {
            successMsg.style.opacity = '1';
            successMsg.style.transform = 'translateY(0)';
        }, 100);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.style.opacity = '0';
            successMsg.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                successMsg.remove();
            }, 300);
        }, 5000);
    }

    // Method to create floating label form
    createFloatingLabelForm(container, fields) {
        const form = document.createElement('form');
        form.className = 'form-enhanced';
        
        fields.forEach(field => {
            const group = document.createElement('div');
            group.className = 'floating-label-group';
            
            const control = document.createElement('input');
            control.type = field.type || 'text';
            control.className = 'form-control';
            control.placeholder = ' ';
            control.required = field.required || false;
            
            const label = document.createElement('label');
            label.className = 'floating-label';
            label.textContent = field.label;
            
            group.appendChild(control);
            group.appendChild(label);
            form.appendChild(group);
        });
        
        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'btn btn-primary btn-floating-submit';
        submitBtn.textContent = 'Submit';
        
        form.appendChild(submitBtn);
        container.appendChild(form);
        
        return form;
    }

    // Method to add icon to floating label
    addIconToFloatingLabel(control, iconClass) {
        const group = control.closest('.floating-label-group');
        if (!group) return;
        
        group.classList.add('floating-label-with-icon');
        
        const icon = document.createElement('i');
        icon.className = `input-icon ${iconClass}`;
        
        group.insertBefore(icon, control);
    }
}

// Initialize floating label manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.floatingLabelManager = new FloatingLabelManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FloatingLabelManager;
} 