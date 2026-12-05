import { Github, MessageCircle, Send, Linkedin, MapPin, Mail } from 'lucide-react';
import type { ContactLink } from '@/data/portfolio';

export const contactIcons: Record<ContactLink['type'], typeof Github> = {
  github: Github,
  whatsapp: MessageCircle,
  telegram: Send,
  linkedin: Linkedin,
};

export { MapPin, Mail };
