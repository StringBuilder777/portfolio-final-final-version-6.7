// Fuente única de los datos del portafolio. Edita aquí el contenido.

export interface Link {
	label: string;
	href: string;
}

export interface Project {
	title: string;
	description: string;
	tags: string[];
	url?: string;
	repo?: string;
}

export type StackId = 'frontend' | 'backend' | 'redes' | 'sistemas' | 'cloud';

export interface Certification {
	title: string;
	issuer: string;
	issued: string;
	expires?: string;
	url: string;
}

export interface StackArea {
	id: StackId;
	title: string;
	summary: string;
	/** Idea que la figura isométrica explica como objeto físico (guía para la skill Anatomy) */
	concept: string;
	techs: string[];
}

export interface Site {
	name: string;
	role: string;
	description: string;
	email: string;
	lang: string;
	links: Link[];
	nav: Link[];
	projects: Project[];
	certifications: Certification[];
	stack: StackArea[];
	skills: string[];
}

export const site: Site = {
	name: 'Luis Emiliano García Sifuentes',
	role: 'Desarrollador FullStack & Arquitecto de TI',
	description:
		'Llevo sistemas de la idea a producción: base de datos y API, la app que usa la gente y la infraestructura Linux que la mantiene en línea y segura.',
	email: 'luisemi2606@gmail.com',
	lang: 'es',
	links: [
		{ label: 'GitHub', href: 'https://github.com/StringBuilder777' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/stringbuilder/' },
	],
	nav: [
		{ label: 'Inicio', href: '/' },
		{ label: 'Stack', href: '/stack/' },
		{ label: 'Proyectos', href: '/proyectos/' },
		{ label: 'Certificaciones', href: '/certificaciones/' },
		{ label: 'Sobre mí', href: '/sobre-mi/' },
		{ label: 'Contacto', href: '/contacto/' },
	],
	projects: [
		{
			title: 'ERP operativo ROCEEL',
			description:
				'PWA donde los operadores registran trabajo y ubicación y administración lo consulta en tiempo real. RBAC y RLS, sesiones con cookies httpOnly y backend FastAPI en Docker publicado con Cloudflare Tunnel.',
			tags: ['React', 'PWA', 'FastAPI', 'Supabase', 'Docker', 'Cloudflare Tunnel'],
		},
		{
			title: 'Migración Supabase Cloud → NAS',
			description:
				'Migración en curso de base de datos, Auth, Storage y Realtime del ERP a Supabase self-hosted en un NAS UGREEN: RAID + Btrfs, cloudflared como servicio systemd y PostgreSQL vía Supavisor sin puertos abiertos.',
			tags: ['Supabase', 'Docker Compose', 'PostgreSQL', 'Linux', 'Cloudflare'],
			repo: 'https://github.com/StringBuilder777/supabase-cloud-to-nas-migration',
		},
		{
			title: 'Road To Tech 2026',
			description:
				'Plataforma de registro del hackathon con verificación de correo y QR automático por equipo; correos fuera de spam con Resend/Amazon SES y DMARC.',
			tags: ['Supabase Auth', 'Resend', 'Amazon SES'],
			url: 'https://road2tech.com',
		},
		{
			title: 'NetSec Repaso',
			description:
				'Guía interactiva de seguridad de redes: concepto, comandos IOS, laboratorio, ataque y defensa y examen de práctica por tema (AAA, 802.1X, SNMP, Syslog, NTP).',
			tags: ['React', 'TypeScript', 'Vite', 'Vitest', 'Cisco IOS'],
			repo: 'https://github.com/StringBuilder777/Sicso_web',
		},
		{
			title: 'Laboratorios Cisco (SICSO)',
			description:
				'Laboratorios documentados en equipo físico y simulado: actualización de IOS por TFTP en un Cisco 1941, túneles GRE, VLANs, NAT y ACLs.',
			tags: ['Cisco IOS', 'Packet Tracer', 'GRE', 'NAT / ACL'],
			repo: 'https://github.com/StringBuilder777/SICSO',
		},
		{
			title: 'NetCli',
			description: 'Herramienta de terminal en Rust que automatiza y audita configuraciones de equipos Cisco.',
			tags: ['Rust', 'TUI', 'Cisco'],
			repo: 'https://github.com/StringBuilder777/NetCli',
		},
	],
	certifications: [
		{
			title: 'Fortinet NSE 1 Certified in Cybersecurity',
			issuer: 'Fortinet',
			issued: 'nov. 2026',
			expires: 'nov. 2028',
			url: 'https://www.credly.com/badges/de109fb9-2637-4c16-9aac-a122c8336133',
		},
		{
			title: 'Fortinet Cybersecurity and Cloud Fundamentals 1.0',
			issuer: 'Fortinet',
			issued: 'nov. 2026',
			url: 'https://www.credly.com/badges/a3c94de1-b9b6-40f9-ac2f-47cc9d4b47b5',
		},
		{
			title: 'Claude Academy: Claude 101',
			issuer: 'Anthropic',
			issued: 'nov. 2026',
			url: 'https://academy.claude.com/verify/0f0071dbc2a7800c2429c11e3b8f29d6',
		},
		{
			title: 'LFC108: Cybersecurity Essentials',
			issuer: 'The Linux Foundation',
			issued: 'oct. 2026',
			url: 'https://www.credly.com/badges/bae0389a-a145-4539-82da-10a89144616c',
		},
		{
			title: 'Networking Basics',
			issuer: 'Cisco',
			issued: 'jul. 2026',
			url: 'https://www.credly.com/earner/earned/badge/4cb72bf4-ea3a-4c9c-83e1-b3a61a48059e',
		},
		{
			title: 'Networking Devices and Initial Configuration',
			issuer: 'Cisco',
			issued: 'jul. 2026',
			url: 'https://www.credly.com/earner/earned/badge/14084141-488d-4df7-af0c-8a0dba581a96',
		},
		{
			title: 'LFS101: Introduction to Linux',
			issuer: 'The Linux Foundation',
			issued: 'jul. 2026',
			url: 'https://www.credly.com/badges/bc044b09-401c-46c6-bc45-bd4fe7d7906a',
		},
	],
	stack: [
		{
			id: 'frontend',
			title: 'Frontend',
			summary: 'Interfaces rápidas y accesibles que envían el mínimo JavaScript necesario.',
			concept: 'Arquitectura de islas: una imprenta que estampa HTML estático y solo enciende las piezas interactivas.',
			techs: ['TypeScript', 'JavaScript', 'React', 'Astro', 'CSS'],
		},
		{
			id: 'backend',
			title: 'Backend',
			summary: 'Servicios con Rust, Java/Quarkus y PHP/Laravel; datos con MySQL y PostgreSQL, y autenticación con Supabase.',
			concept: 'Ciclo de una petición: un banco de servidores compactos conectado por pistas a depósitos cilíndricos de discos; una petición simulada recorre los servicios y vuelve tras leer o escribir datos.',
			techs: ['Rust', 'REST', 'Java', 'Quarkus', 'PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'Supabase'],
		},
		{
			id: 'redes',
			title: 'Redes y seguridad',
			summary: 'Conectividad y defensa de la red: Cisco, VLANs, ACL, firewalls Fortinet y Palo Alto, e inspección con Snort.',
			concept:
				'Enrutamiento y seguridad: un rack con equipos Cisco, firewall ACL y un FortiGate adicional. La simulación muestra el filtrado ACL y la selección del siguiente salto por el prefijo más largo.',
			techs: ['Cisco IOS', 'Packet Tracer', 'Fortinet', 'Palo Alto Networks', 'Snort', 'Enrutamiento', 'VLAN / VLSM', 'ACL / NAT', 'SSH', 'TLS', 'IAM', 'OWASP', 'Rust'],
		},
		{
			id: 'sistemas',
			title: 'Sistemas y servidores',
			summary: 'Administración de Linux y servidores: servicios, usuarios, permisos, monitoreo y respaldos.',
			concept: 'Una fábrica isométrica de peluches: entran piezas por arriba, bajan a una cámara con fuego, pasan por una prensa de confección y salen a una cinta como Tux de Linux, macOS y después solo Linux.',
			techs: ['Linux', 'Bash', 'systemd', 'SSH', 'Usuarios y permisos', 'Monitoreo', 'Respaldos'],
		},
		{
			id: 'cloud',
			title: 'Cloud',
			summary: 'Infraestructura que escala sola y se despliega de forma reproducible.',
			concept: 'Autoescalado: un rack que enciende módulos de servidor cuando sube la carga y los apaga cuando baja.',
			techs: ['Docker', 'CI/CD', 'AWS'],
		},
	],
	skills: ['Rust', 'TypeScript', 'Python', 'Java / Quarkus', 'FastAPI', 'React', 'Astro', 'Flutter', 'PostgreSQL / Supabase', 'Docker', 'Linux', 'Cisco IOS', 'Cloudflare', 'AWS', 'Git / GitHub'],
};
