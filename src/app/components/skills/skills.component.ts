import { Component } from '@angular/core';
@Component({ selector: 'app-skills', templateUrl: './skills.component.html', styleUrls: ['./skills.component.css'] })
export class SkillsComponent {
    groups = [
        { title: 'Programming', items: ['Java', 'Python', 'C++', /*'JavaScript',*/ 'TypeScript'] },
        { title: 'Backend & Database', items: ['Spring Boot', 'Spring MVC', 'Spring Data', 'REST APIs', 'JPA / Hibernate', 'MySQL', 'SQL'] },
        { title: 'Frontend', items: ['Angular', 'HTML', 'CSS','Bootstrap'] },
        { title: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'Transformers', 'Prompt Engineering', 'RAG', 'LangChain'] },
        { title: 'Cloud & Tools', items: ['AWS', 'Git', 'GitHub', 'Vs Code', 'Postman', 'Swagger', 'Maven'] }
    ];
}
