export interface ProjectLink {
	label: string;
	url: string;
}

export interface Project {
	name: string;
	tagline: string;
	description: string;
	tech: string[];
	links: ProjectLink[];
}

export const projects: Project[] = [
	{
		name: 'ApparelPro',
		tagline: 'apparel manufacturing application',
		description:
			'Fully integrated multi-module web application covering Order Management, Material Consumption through Orderwise Inventory, General Inventory, and Production Control.',
		tech: ['React', 'TypeScript', 'C#', 'REST API', 'SQL Server'],
		links: [
			{ label: 'Front-end', url: 'https://github.com/tpk0106/apparelpro-front-end-react' },
			{ label: 'Back-end', url: 'https://github.com/tpk0106/ApparelPro' },
		],
	},
	{
		name: 'Sri Lanka Society of Queensland',
		tagline: 'community organisation website',
		description:
			'Website for the Sri Lanka Society of Queensland, built with React 19, TypeScript and Tailwind CSS.',
		tech: ['React 19', 'TypeScript', 'Tailwind CSS'],
		links: [{ label: 'Live Site', url: 'https://slsq-new.netlify.app/' }],
	},
	{
		name: 'Clothing Online Store',
		tagline: 'e-commerce with payment facility',
		description:
			'Online clothing store with a full shopping and checkout flow, built with React, TypeScript and Tailwind CSS.',
		tech: ['React', 'TypeScript', 'Tailwind CSS'],
		links: [{ label: 'Live Site', url: 'https://resplendent-daffodil-b90d07.netlify.app/' }],
	},
	{
		name: 'PowerApp CodeApp Hotel Booking',
		tagline: 'Power Platform sample application',
		description:
			'Hotel booking sample application built as a Power Platform Code App, using Dataverse, React 19, TypeScript and Tailwind CSS.',
		tech: ['Power Platform', 'Dataverse', 'React 19', 'TypeScript', 'Tailwind CSS'],
		links: [{ label: 'Code', url: 'https://github.com/tpk0106/Hotel-Booking' }],
	},
	{
		name: 'NASA Project',
		tagline: 'SpaceX mission tracker',
		description:
			'Explore launching missions using real SpaceX data, built with Node.js and MongoDB.',
		tech: ['Node.js', 'MongoDB'],
		links: [{ label: 'Code', url: 'https://github.com/tpk0106/NASAProject' }],
	},
];
