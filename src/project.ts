

export interface Project {
    title: string;

    description: string;

    technologies: string[];

    githubLink: string;

    liveLink: string;
}

export class ProjectClass {
     aboutMe1 = "I'm a Computer Science graduate of Florida International University with six years of C# experience from school, games and personal projects."
    aboutMe2 = "I work as an IT Helpdesk Technician, where I've closed more than 3,600 tickets and ranked #1 of 50 technicians for multiple months. That's where my project ideas come from: I like building tools that fix problems I've seen people run into."
}

export const tracker: Project =
{
    title: 'IT Asset and Ticket Tracker',
    description: "A help desk app for managing support tickets and equipment. Technicians can filter the queue, assign work, update statuses and see each device's repair history.",
    technologies: ["Angular", "TypeScript", "SQL Server", "Entity Framework Core", "ASP.NET Core", "C#"],
    githubLink: "https://github.com/stewartsmithjr/-it-asset-tracker",
    liveLink:"https://it-asset-ticket-tracker-ezc9g8azd5hff4cn.canadaeast-01.azurewebsites.net"
};

export const GeekText: Project = {
    title: 'Geek Text Bookstore API',
    description: 'A REST API for an online bookstore, built by a five-person Scrum team. I built the six user profile endpoints, with input validation and hashed passwords.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    githubLink: "https://github.com/franciscosierra1915/CEN4010-geek-text-api",
    liveLink: ""
};
export const Bike_Store: Project = {

    title: 'Bike_Store Point-of-Sale App',
    description: 'A desktop point-of-sale app built by a four-person team. I built the login, with salted password hashing, and the sales report logic.',
    technologies: ['C#', 'Windows Forms', 'SQL Server'],
    githubLink: "https://github.com/stewartsmithjr/Bike_Store",
    liveLink: ""
};

export const EX: Project = {
    title: '3D Multiplayer Game (EX)',
    description: 'A 3D multiplayer combat game designed for up to 60 players. Player input drives the combat, while the server runs the AI, applies damage and keeps every player in sync.',
    technologies: ['C#', 'Unity', 'Netcode for GameObjects'],
    githubLink:" ",
    liveLink:''
};
export const RoutingSystem: Project = {
    title: 'SDN Routing System',
    description: 'A Java module for the Floodlight network controller that finds the least-cost path between devices using the Dijkstra algorithm. Tested on virtual networks.',
    technologies: ['Java', 'Floodlight', 'Mininet', 'Linux'],
    githubLink: "https://github.com/stewartsmithjr/Floodlight-Routing",
    liveLink:""
};



