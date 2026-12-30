
import './App.css'
import { tracker } from './project';
import { GeekText } from './project';
import { Bike_Store } from './project';
import { EX } from './project';
import { RoutingSystem } from './project';

function App() {


    return (
        <>
            <section id="header">
                <h1> Stewart Smith Jr</h1>
                <p className = "lead">I build internal tools and business apps, mainly in C# and .NET, with web front ends in React and Angular. </p>
                <p>Currently, I work on a help desk, where I see every day what makes software easy or frustrating to use.</p>
                <p className="links"> <a className="resume" href="/resume.pdf">Resume</a> <a href="https://github.com/stewartsmithjr">GitHub </a> <a href="https://www.linkedin.com/in/stewart-smith-jr/">LinkedIn</a> <a href="mailto:stewartsmithjr@gmail.com">Email</a></p>
            </section>
            <section id="center">
                <section className="project featured">
                    <div>
                       <h2>{tracker.title}</h2><p>{tracker.description}</p>
                        <p className="tech">{tracker.technologies.join(" | ")} </p>
                        <p><a href={tracker.liveLink} >Live Demo</a></p>
                        <p><a href={tracker.githubLink}> View code on GitHub</a></p>
                    </div>
                    <div>
                        <img src = "./visuals/ticket-queue.png"></img>
                        
                    </div>
                </section>

                <section className="project">
                    <div>
                        <h2>{GeekText.title}</h2>
                        <p className="tech">{GeekText.technologies.join(" | ")} </p>
                    </div>
                    <div>
                        <p><a href={GeekText.githubLink}> View code on GitHub</a></p>
                        <p>{GeekText.description}</p>
                    </div>
                </section>
                <section className="project">
                    <div>
                        <h2>{Bike_Store.title}</h2>
                        <p className="tech">{Bike_Store.technologies.join(" | ")} </p>
                    </div>

                    <div>
                        
                        <p><a href={Bike_Store.githubLink}> View code on GitHub</a></p>
                        <p>{Bike_Store.description}</p>
                    </div>

                    </section>
                <section className="project featured">
                    <div>
                        <h2>{EX.title}</h2>
                        <p className="tech">{EX.technologies.join(" | ")} </p> <p>{EX.description}</p>
                    </div>
                    <div>
                       
                        <video src="./visuals/ex-gameplay-clip.mp4" autoPlay muted loop playsInline></video>
                    </div>
                </section>
                <section className="project">
                    <div>
                        <h2>{RoutingSystem.title}</h2>
                       <p className="tech">{RoutingSystem.technologies.join(" | ")} </p>
                    </div>
                    <div>

                        <p><a href={RoutingSystem.githubLink}> View code on GitHub</a></p>
                        <p>{RoutingSystem.description}</p>
                   </div>
                </section>
            </section>

            <section className="project featured">
             
                <div>
                    <img src = "20261217_211305.jpg."></img>
                    <h2 className="aboutMe">About Me</h2>
                </div>
                <div>
                    <p>My name is Stewart Smith Jr. I'm a Computer Science graduate of Florida International University. C# is my strongest language, with six years of experience from school, game development and personal projects. I've also built projects with Java, TypeScript, JavaScript, C++ and SQL.</p>
                    <p>I finished my degree while working full time, and I've been building my own multiplayer game since 2022.</p>
                    <p>I work as an IT Helpdesk Technician, where I've closed more than 3,600 tickets and ranked #1 of 50 technicians for multiple months. Many of my project ideas come from that work, because I like building tools that fix problems I've seen myself.</p>
                    
                    <p className = "looking">I'm looking for an entry-level software engineering role where I can use my programming skills and support experience to build tools people need. For further inquiries,  feel free to reach out to me at <a href="mailto:stewartsmithjr@gmail.com">stewartsmithjr@gmail.com</a>.</p>

                </div>

                
            </section>


            <section id = "spacer"></section>
        </>
    )
}

export default App
