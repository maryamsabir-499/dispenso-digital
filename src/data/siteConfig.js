export const siteConfig = {
  name: 'Dispenso Digital',
  // TODO: management se confirm karein
    email: 'Info.dispensodigital@gmail.com',
  phone: '+92 3134676025',
  whatsapp: '+923134676025', 
  address: '',
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
]

// DRAFT copy: management se approve karwayein
export const hero = {
  eyebrow: 'Digital Agency',
  title: 'Your brand, built for the digital world.',
  subtitle:
    'Dispenso Digital is a digital agency. Tell us about your goals and we will talk through how we can help.',
  whatsappMessage: 'Hello Dispenso Digital, I would like to discuss a project.',
}

// WhatsApp number khali ho to null wapas karta hai (button nahi dikhega)
export function whatsappLink(message = '') {
  if (!siteConfig.whatsapp) return null
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
}