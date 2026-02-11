import { z } from 'zod';
import SkillsCard from './components/tambo/SkillsCard';
import ProjectCard from './components/tambo/ProjectCard';
import ServiceCard from './components/tambo/ServiceCard';
import ContactCard from './components/tambo/ContactCard';
import AboutCard from './components/tambo/AboutCard';

export const tamboComponents = [
    {
        name: 'SkillsCard',
        description: 'Displays Ihtisham\'s technical skills with proficiency levels. Use when user asks about skills, technologies, tech stack, or what tools/languages Ihtisham knows.',
        component: SkillsCard,
        propsSchema: z.object({
            skills: z.array(z.object({
                name: z.string().describe('Name of the skill like React, JavaScript, Firebase, etc.'),
                level: z.number().min(0).max(100).describe('Proficiency level from 0-100'),
                color: z.string().optional().describe('Hex color code for the skill bar'),
            })).optional().describe('Array of skills to display. If omitted, all skills are shown.'),
        }),
    },
    {
        name: 'ProjectCard',
        description: 'Displays project information. Use when user asks about projects, work, portfolio, or what Ihtisham has built. Set showAll=true to show all projects.',
        component: ProjectCard,
        propsSchema: z.object({
            title: z.string().optional().describe('Project title'),
            description: z.string().optional().describe('Project description'),
            tags: z.array(z.string()).optional().describe('Technology tags'),
            emoji: z.string().optional().describe('Project emoji icon'),
            category: z.enum(['frontend', 'fullstack']).optional().describe('Project category'),
            showAll: z.boolean().optional().describe('Set to true to display all projects as a list'),
        }),
    },
    {
        name: 'ServiceCard',
        description: 'Displays services that Ihtisham offers. Use when user asks about services, what Ihtisham can do, pricing, or hiring. Set showAll=true to show all services.',
        component: ServiceCard,
        propsSchema: z.object({
            title: z.string().optional().describe('Service title'),
            description: z.string().optional().describe('Service description'),
            features: z.array(z.string()).optional().describe('List of service features'),
            showAll: z.boolean().optional().describe('Set to true to display all services'),
        }),
    },
    {
        name: 'ContactCard',
        description: 'Displays contact information and social links. Use when user asks how to contact, hire, reach, email, or connect with Ihtisham.',
        component: ContactCard,
        propsSchema: z.object({
            message: z.string().optional().describe('Optional custom message or CTA'),
        }),
    },
    {
        name: 'AboutCard',
        description: 'Displays information about Ihtisham — bio, stats, experience. Use when user asks who Ihtisham is, about him, his background, experience, or introduction.',
        component: AboutCard,
        propsSchema: z.object({
            highlight: z.string().optional().describe('Optional text to highlight in the about section'),
        }),
    },
];
