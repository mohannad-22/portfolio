export const easeInOut = (t: number): number => {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
};

export const fadeIn = (element: HTMLElement, duration: number = 500): void => {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    requestAnimationFrame(() => {
        element.style.opacity = '1';
    });
};

export const slideInFromLeft = (element: HTMLElement, duration: number = 500): void => {
    element.style.transform = 'translateX(-100%)';
    element.style.transition = `transform ${duration}ms ease-in-out`;
    requestAnimationFrame(() => {
        element.style.transform = 'translateX(0)';
    });
};

export const triggerAnimationOnScroll = (element: HTMLElement, animationClass: string): void => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                element.classList.add(animationClass);
                observer.unobserve(entry.target);
            }
        });
    });
    observer.observe(element);
};