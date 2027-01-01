import { Component } from '@angular/core';
interface Project { name: string; description: string; stack: string[]; link?: string; }
@Component({ selector: 'app-projects', templateUrl: './projects.component.html', styleUrls: ['./projects.component.css'] })
export class ProjectsComponent {
    projects: Project[] = [
        { name: 'Intern Portal', description: 'A Spring Boot backend project focused on building an intern portal.', stack: ['Java', 'Spring Boot', 'REST API', 'MySQL'], link: 'https://github.com/sarojkrmahto/intern-portal' },
        { name: 'ePharmacy', description: 'Team capstone application with features to register users, browse and search medicines, categorise medicines and change passwords.', stack: ['Java', 'Angular', 'Spring Boot', 'MySQL'] },
        // { name: 'Sentiment Analysis', description: 'A machine-learning project for sentiment classification. Reported model metrics: accuracy 88.47%, precision 87.52%, recall 89.86% and F1-score 88.67%.', stack: ['Python', 'Machine Learning', 'NLP'], link: 'https://github.com/sarojkrmahto/sentiment-analysis/' },
        { name: 'Sentiment Analysis', description: 'A machine-learning project for sentiment classification.', stack: ['Python', 'Machine Learning', 'NLP'], link: 'https://github.com/sarojkrmahto/sentiment-analysis/' },
        { name: 'Data Analytics Projects', description: 'A collection of analytical case studies covering Instagram user analytics, movie analysis, hiring, loan data, operations metrics and call-volume analysis.', stack: ['Python', 'SQL', 'numpy', 'Pandas', 'matplotlib', 'Data Analysis'], link: 'https://github.com/sarojkrmahto?tab=repositories/' }
    ];
}
