export const serviceOptions = [
  'Business website', 'Landing page', 'Website redesign', 'SEO & performance',
  'Maintenance & support', 'Starter package', 'Growth package', 'Premium package', 'Not sure yet',
];

export function validateContact(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = 'Please enter your name.';
  else if (values.name.trim().length > 100) errors.name = 'Please keep your name under 100 characters.';
  if (!values.email?.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  else if (values.email.length > 254) errors.email = 'Please enter a shorter email address.';
  if (values.business?.length > 150) errors.business = 'Please keep the business name under 150 characters.';
  if (!values.service?.trim()) errors.service = 'Please choose what you need.';
  else if (!serviceOptions.includes(values.service.trim())) errors.service = 'Please choose one of the available services.';
  if (!values.message?.trim()) errors.message = 'Please tell us a little about your project.';
  else if (values.message.trim().length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';
  else if (values.message.length > 3000) errors.message = 'Please keep your message under 3,000 characters.';
  return errors;
}
