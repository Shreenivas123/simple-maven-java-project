const FEATURE_INFO = {
    fast: 'Our advanced caching and optimization techniques ensure lightning-fast load times.',
    secure: 'We use industry-standard security protocols including SSL/TLS encryption and regular security audits.',
    responsive: 'Our designs adapt seamlessly to all screen sizes using modern CSS Grid and Flexbox.',
    scalable: 'Built with cloud-native architecture to handle millions of concurrent users.',
    innovative: 'We stay ahead of the curve with cutting-edge technologies and modern development practices.',
    support: 'Our expert support team is available around the clock to assist you with any questions.'
};

const ACTION_MESSAGES = {
    'Request Demo': 'Thanks for your interest! Our team will contact you shortly to schedule a demo.',
    'View Pricing': 'Our pricing plans are customized based on your needs. Contact us for a quote!',
    'Read Documentation': 'Documentation is available at: docs.mywebsite.com'
};

function notify(message) {
    alert(message);
}

function onClickAll(selector, handler) {
    for (const element of document.querySelectorAll(selector)) {
        element.addEventListener('click', handler);
    }
}

function handleCtaClick() {
    notify('Welcome! Thanks for your interest from GitHub Actions CI/CD!');
}

function handleFeatureClick(event) {
    const { feature } = event.currentTarget.dataset;
    notify(FEATURE_INFO[feature] ?? 'Learn more about this feature');
}

function handleActionClick(event) {
    const message = ACTION_MESSAGES[event.currentTarget.textContent.trim()];
    if (message) {
        notify(message);
    }
}

function getValidationError(name, email, message) {
    if (!name || !email || !message) {
        return 'Please fill in all fields';
    }
    if (!email.includes('@')) {
        return 'Please enter a valid email address';
    }
    return null;
}

function handleContactSubmit() {
    const fields = ['name', 'email', 'message'].map((id) => document.getElementById(id));
    const [name, email, message] = fields.map((field) => field.value.trim());

    const error = getValidationError(name, email, message);
    if (error) {
        notify(error);
        return;
    }

    notify(`Thank you, ${name}! Your message has been received. We'll get back to you soon at ${email}.`);

    for (const field of fields) {
        field.value = '';
    }
}

function handleAnchorClick(event) {
    event.preventDefault();
    const href = event.currentTarget.getAttribute('href');
    // A bare "#" is not a valid selector and would make querySelector throw
    const target = href.length > 1 ? document.querySelector(href) : null;
    target?.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.cta-button')?.addEventListener('click', handleCtaClick);
    onClickAll('.feature-button', handleFeatureClick);
    onClickAll('.action-button', handleActionClick);
    document.querySelector('.submit-button')?.addEventListener('click', handleContactSubmit);
    onClickAll('a[href^="#"]', handleAnchorClick);
});
