export interface SkillCategory {
	name: string;
	skills: string[];
}

export const skillCategories: SkillCategory[] = [
	{
		name: 'Languages',
		skills: ['C#', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
	},
	{
		name: 'Frameworks & UI',
		skills: ['React', 'Angular', 'Tailwind CSS', 'MVC'],
	},
	{
		name: 'Data & APIs',
		skills: ['SQL Server', 'Oracle', 'Entity Framework', 'REST Web API'],
	},
	{
		name: 'Tooling & Practices',
		skills: ['Git', 'CI/CD', 'Claude Code'],
	},
];
