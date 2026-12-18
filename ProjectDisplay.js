// KHOGDEN
class Subject
{
    constructor(header, paragraphs)
    {
        this.header = header;
        this.paragraphs = paragraphs;
    }
}

class Label
{
    constructor(text, colorHex)
    {
        this.text = text;
        this.colorHex = colorHex;
    }
}

// Stores data about my projects I took credit in.
projects = []; 
class Project
{
    labels = [];
    media = "";
    subjects = [];
    year = "";

    constructor(title)
    {
        this.title = title;
        projects.push(this);
    }
}

// Return a project by it's title.
function FindProject(projectTitle)
{
    for(let i = 0; i < projects.length; i++)
    {
        if(projects[i].title == projectTitle)
            return projects[i];
    }

    return null;
}

// Display project on HTML.
function DisplayProject(projectTitle)
{
    project = FindProject(projectTitle);
    const header = document.getElementById("projectTitle");
    const year = document.getElementById("projectYear");
    const media = document.getElementById("projectMedia");
    const labels = document.getElementById("projectLabels");
    const content = document.getElementById("projectContent");

    // Display found project.
    header.innerHTML = "</br>" + project.title;
    year.innerHTML = project.year;
    media.innerHTML = "</br>" + project.media;

    // Display labels/keywords for project.
    labels.innerHTML = "";
    for(let i = 0; i < project.labels.length; i++)
    {
        let label = project.labels[i];
        labels.innerHTML += "<div class='label' style='background-color: " + label.colorHex + "'>" + label.text + "</div> ";
    }

    // Display all subjects of project.
    content.innerHTML = "</br>";
    for(let i = 0; i < project.subjects.length; i++)
    {
        content.innerHTML += "<h3>" + project.subjects[i].header + "</h3>"
        for(let e = 0; e < project.subjects[i].paragraphs.length; e++)
        {
            content.innerHTML += "<p>" + project.subjects[i].paragraphs[e] + "</p>";
        }

        content.innerHTML += "</br>";
    }
}

// Usable labels.
var cpp = new Label("C++", "#176cff");
var cSharp = new Label("C#", "#4589ff");
var js = new Label("JavaScript", "#7c6500");
var ueBlueprint = new Label("UE Blueprint", "#394753");
var html = new Label("HTML", "#df6f06");
var cSound = new Label("CSound", "#378cfc");
var glsl = new Label("GLSL", "#fc5437");
var hlsl = new Label("HLSL", "#442fff");
var oop = new Label("OOP", "#9d5b1e");
var unity = new Label("Unity Engine", "#5d5f5f");
var unreal = new Label("Unreal Engine", "#912a2a");
var blender = new Label("Blender", "#eb7e02");
var renoise = new Label("Renoise", "#e4842a");
var levelDesign = new Label("Level Design", "#d30094");
var research = new Label("Research", "#d36104");
var scrum = new Label("SCRUM", "#7a0d4f");
var github = new Label("GitHub", "#754ada");


// My projects.


// Final year project
var finalProject = new Project("Final Project");
finalProject.year = "2024";
finalProject.media = "<img src='Images/infinitecosmos.png' alt='Final project' width='400'>";
finalProject.labels.push(unity);
finalProject.labels.push(cSharp);
finalProject.labels.push(cSound);
finalProject.labels.push(levelDesign);
finalProject.labels.push(research);
finalProject.labels.push(github);
finalProject.labels.push(blender);

finalProject.subjects.push(new Subject(
    "Summary",
    [
        "This is my final year project I completed at University of Greenwich. This project involved research towards a solution for the repetitiveness that comes from linear video-game soundtracks.",
        "Music matters in video-games. Despite the current state of the art with soundtracks however, games still often use linear soundtracks which gradually become tedious and break immersion from player experience. <i>Plut, C. and Pasquier, P. (2019)</i>",
        "This project uses generative music to study immersion within participants while playing."
    ]
));

finalProject.subjects.push(new Subject(
    "Project Pitch",
    [
        "<a href='PDFs/finalprojectpitch.pdf'>Click here to see the project pitch.</a>"
    ]
));

finalProject.subjects.push(new Subject(
    "GitHub",
    [
        "<a href='https://github.com/Kh8407j/FinalProject'>Click here to see the GitHub repository used during study.</a>",
    ]
));

finalProject.subjects.push(new Subject(
    "CSound",
    [
        "During development of the project solution, I was looking for ways to integrate generative music into Unity Engine. My supervisor knew of a music computing system called CSound and recommended it to me, which had it's own Unity package.",
        "While I didn't do CSound programming, I learnt how to implement generative music coded through CSound into Unity as part of my project."
    ]
));

finalProject.subjects.push(new Subject(
    "Media",
    [
        "<iframe src='https://drive.google.com/file/d/1q_CWNehfZ6HrU2obfkbmDyLB1g_Qp5ca/preview' width='640' height='480'></iframe>"
    ]
));

// Brighton Love Match
var brighton = new Project("Brighton Love Match");
brighton.year = "2024";
brighton.media = "<img src='Images/brightonlovematch.png' alt='Brighton Love Match' width='400'>";
brighton.labels.push(unity);
brighton.labels.push(cSharp);
brighton.labels.push(github);

brighton.subjects.push(new Subject(
    "Summary",
    [
        "A Match Made in Brighton is a submission I collaborated on as team of five in-person for the <a href='https://itch.io/jam/2024-valentines-day-game-jam'>2024 Valentine's Day Game Jam.</a> Participating in this game jam was part of a module I was studying for University of Greenwich, 'Rapid Prototyping'. I had the role of programming in C#.",
        "<a href='https://itch.io/jam/2024-valentines-day-game-jam/rate/2555421'>Click here to see the game submission and download.</a>"
    ]
));

brighton.subjects.push(new Subject(
    "GitHub",
    [
        "GitHub was used in collaboration with working on this project.",
        "<a href='https://github.com/Mesdwe/BrightonLoveMatch'>Click here to see the GitHub repository used for this game jam submission.</a>",
    ]
));

// Reverse Venom
var reverseVenom = new Project("Reverse Venom");
reverseVenom.year = "2026";
reverseVenom.media = "<img src='Images/reversevenom.png' alt='Reverse Venom' width='400'>";
reverseVenom.labels.push(js);
reverseVenom.labels.push(html);
reverseVenom.labels.push(levelDesign);
reverseVenom.labels.push(oop);

reverseVenom.subjects.push(new Subject(
    "Summary",
    [
        "Reverse Venom is my submission for <a href='https://itch.io/jam/mini-jam-208-inverted'>Mini Jam 208: Inverted.</a> I wanted to use this game jam to challenge myself at making a game project outside of a game engine.",
        "With the keyword 'Inverted' and the limitation of the game jam being 'Enemies to weapons', I had the idea of a game where two opponents are put in an arena with a snake, which can be manipulated to target one player."
    ]
));

reverseVenom.subjects.push(new Subject(
    "Pseudo Code",
    [
        "During the first day of the game jam, I took the time to do some small pseudo code to get an idea of what interactable objects the game would need, and what functionalities each object would have.",
        "This especially assisted me in the game's later software development considering the game was being made outside of a game engine.",
        "The only class that was left out of the final submission was the manager class idea.",
        "<img src='Images/reversevenom_pseudocode_0.jpg' alt='Design page 1' width='400'> <img src='Images/reversevenom_pseudocode_1.jpg' alt='Design page 2' width='400'>",
    ]
));

reverseVenom.subjects.push(new Subject(
    "Media",
    [
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/A_-RlTP4Oj8?si=tiSrnm567lhG3YMT" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        '<a href="https://love-vixen.itch.io/reverse-venom">Click here to see the Itch.io page, where the game can be played.</a>'
    ]
));

// Shader Programming
var shaderProgramming = new Project("Shader Programming");
shaderProgramming.year = "2024";
shaderProgramming.media = "<img src='Images/shaderprogramming.png' alt='Shader Programming' width='400'>";
shaderProgramming.labels.push(unreal);
shaderProgramming.labels.push(ueBlueprint);
shaderProgramming.labels.push(glsl);
shaderProgramming.labels.push(hlsl);
shaderProgramming.labels.push(github);

shaderProgramming.subjects.push(new Subject(
    "Summary",
    [
        "For the shader programming module at University of Greenwich, we focused on learning the node-based material editor in Unreal Engine. Alongside shaders, we were taught how to use Unreal Engine's Niagara system.",
        "To get us warmed up with understanding shader programming, our tutor introduced us to the website Shadertoy, which uses the language GLSL. We were also taught how we could convert GLSL to HLSL so that it could be added into Unreal Engine.",
    ]
));

shaderProgramming.subjects.push(new Subject(
    "Shadertoy",
    [
        "Below are some examples of the shaders made when being taught the basics of shader programming through Shadertoy.",
        "<a href='https://www.shadertoy.com/view/s3VXzR'>Example 1.</a>",
        "<a href='https://www.shadertoy.com/view/73VSRz'>Example 2.</a>",
        "<a href='https://www.shadertoy.com/view/X3lGRH'>Example 3.</a>",
    ]
));

shaderProgramming.subjects.push(new Subject(
    "Unreal Engine, University Presentation",
    [
        "The final presentation I made for the shader programming module focuses on the shaders created through Unreal Engine.",
        "<a href='PDFs/shaderprogrammingpresentation.pdf'>Click here to see the presentation.</a>"
    ]
));

shaderProgramming.subjects.push(new Subject(
    "GitHub",
    [
        "<a href='https://github.com/Kh8407j/ShaderProgramming'>Click here to see the GitHub repository used during study.</a>",
    ]
));

// AI for Games
var aiForGames = new Project("AI for Games");
aiForGames.year = "2023";
aiForGames.media = "<img src='Images/aiforgames.png' alt='AI for Games' width='400'>";
aiForGames.labels.push(unity);
aiForGames.labels.push(cSharp);
aiForGames.labels.push(github);
aiForGames.labels.push(blender);

aiForGames.subjects.push(new Subject(
    "Summary",
    [
        "During the AI for Games course at university, our tutor taught us how we could implement different automation techniques into games.",
        "For my project, I used perlin noise for a level generating system. To complement this, I also added NPCs that would navigate their way to the player.",
    ]
));

aiForGames.subjects.push(new Subject(
    "Perlin Noise",
    [
        "Perlin noise was used to decide what tiles to generate on a flat surface level. There were grass, stone and lava themed tiles to choose from.",
        "The use of perlin noise allows for a unique level experience each time, while making sure it isn't relying on being 'random'."
    ]
));

aiForGames.subjects.push(new Subject(
    "NPCs",
    [
        "I wanted to challenge myself during this project to create a pathfinding system from scratch, due to Unity's built-in AI navigation tools being limited to already created levels. I wanted a pathfinding system that could adapt to levels that were generated through perlin noise.",
        "To assist the NPCs, tiles would contain references for their neighbor tiles. The AI could use this to determine which tile was closest to their target destination, while checking to see which tiles were lava to avoid stepping over those ones.",
    ]
));

aiForGames.subjects.push(new Subject(
    "GitHub",
    [
        "<a href='https://github.com/Kh8407j/AiForGames/tree/main'>Click here to see the GitHub repository used during study.</a>",
    ]
));

// Game Audio
var gameAudio = new Project("Game Audio");
gameAudio.year = "2024";
gameAudio.media = "<img src='Images/gameaudio.png' alt='Game Audio' width='400'>";
gameAudio.labels.push(unreal);
gameAudio.labels.push(ueBlueprint);
gameAudio.labels.push(renoise);
gameAudio.labels.push(github);

gameAudio.subjects.push(new Subject(
    "Summary",
    [
        "At Univerity of Greenwich, the game audio module would teach us different methods for creating audio of all types. This was one of the few modules that involved doing work in other places rather than simply using computer software. At the end of the module, we made a reflective log to explain what we did in the process of making all of our audio files.",
    ]
));

gameAudio.subjects.push(new Subject(
    "Tascam Recordings",
    [
        "At one point during this module, we got to borrow the university's Tascam recorders and take them outside of campus. Using these Tascams, we'd record different environmental scenes.",
        "To get a recording of a busy crowd, the university recommended going into the Greenwich market place that was nearby to the campus.",
    ]
));

// Voltic Speed
var volticSpeed = new Project("Voltic Speed");
volticSpeed.year = "2022 - 2023";
volticSpeed.media = "<img src='Images/volticspeed.png' alt='Voltic Speed' width='400'>";
volticSpeed.labels.push(unity);
volticSpeed.labels.push(cSharp);
volticSpeed.labels.push(github);
volticSpeed.labels.push(scrum);

volticSpeed.subjects.push(new Subject(
    "Summary",
    [
        "During the group project module at university, I joined a group of three other friends to come up with a game, which purpose was to promote electric vehicles. I had the role of programming in C# and UI design.",
    ]
));

volticSpeed.subjects.push(new Subject(
    "Demo Video",
    [
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/yJ-zX1XOjBc?si=J7SvCsi3Rlk7rGUj" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        'This video was made as part of a presentation our group did at the end of the module.',
    ]
));

volticSpeed.subjects.push(new Subject(
    "GitHub",
    [
        "<a href='https://github.com/CalHilDev/VolticSpeed'>Click here to see the GitHub repository used during study.</a>",
    ]
));

volticSpeed.subjects.push(new Subject(
    "Website",
    [
        "<a href='https://kirkhogden12.wixsite.com/voltic-speed'>Click here to see the promotional website made during development of this project.</a>",
    ]
));

// Grit Crystal
var gritCrystal = new Project("Grit Crystal");
gritCrystal.year = "2020";
gritCrystal.media = "<img src='Images/gritcrystal1.jpg' alt='Grit Crystal' width='400'>";
gritCrystal.labels.push(unity);
gritCrystal.labels.push(cSharp);
gritCrystal.labels.push(blender);

gritCrystal.subjects.push(new Subject(
    "Summary",
    [
        "Grit Crystal is a racing game project I started a few months before starting my first year at University of Greenwich. I wanted to create a game with a low-poly look, as at the time I was inspired by the game 'Night of the Consumers', developed by Germfood.",
        "I initially aimed for this game to be my first project to include online multiplayer, however I would learn afterwards the importance of implementing online funcionality as early as possible rather than later down the line.",
        "This game includes gamepad support and up to four players in splitscreen multiplayer. (I had a lot of fun playing this game with my university roommates when showing it to them!)",
    ]
));

gritCrystal.subjects.push(new Subject(
    "In-development Showcase Video",
    [
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/4kAbrtstSzY?si=odhRtmUwl5W3W7DW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        'This showcase video was uploaded back when the game was still in development.',
    ]
));

// Project LazerEdge
var lazerEdge = new Project("Project LazerEdge");
lazerEdge.year = "2024 - Present";
lazerEdge.media = "<img src='Images/projectlazeredge.png' alt='Project LazerEdge' width='400'>";
lazerEdge.labels.push(unity);
lazerEdge.labels.push(cSharp);
lazerEdge.labels.push(github);
lazerEdge.labels.push(blender);

lazerEdge.subjects.push(new Subject(
    "Summary",
    [
        "Project LazerEdge is a top-down shooter, in which players think and work with unique tiles to reach their opponents in unexpected ways.",
    ]
));

lazerEdge.subjects.push(new Subject(
    "Multiplayer and Gamepad Support",
    [
        "The game uses Photon PUN2 for online multiplayer support. RPCs are used to instantiate projectile objects, telling other clients when a loot chest has been opened, or repositioning/synchronizing tile positions. OnPhotonSerializeView and transfrom views are used to synchronize values such as player health and entity locations.",
        "Offline multiplayer and gamepad support is also featured. In local play, players can join by pressing ESC on keyboard or Start on gamepad.",
    ]
));

lazerEdge.subjects.push(new Subject(
    "NPC Pathfinding",
    [
        "Because the level is made up of tile gameobjects, a pathfinding system was made, based on Dijkstra's algorithm. A SetDestination() function is included in the CPU programming, in which the script uses the level's tile neighbors to scan around the level for a path. Once it finds a route that reaches the destination, it will return that path data and the CPU player will follow it.",
    ]
));

lazerEdge.subjects.push(new Subject(
    "Perlin Noise",
    [
        "Perlin noise is used during level generation, along with a seed value. In the level data, some tiles are affected by the seed in deciding whether it should be generated or ignored. This is often used to make sure loot chests are in different locations each session.",
    ]
));

lazerEdge.subjects.push(new Subject(
    "Multiplayer Showcase Video",
    [
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/rHQBWasycJ4?si=yzg1SJOAivCjuFte" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        'This is a showcase video that shows versus multiplayer gameplay.',
    ]
));

// Crown Rush
var crownRush = new Project("Crown Rush");
crownRush.year = "2021";
crownRush.media = "<img src='Images/crownrush.png' alt='Crown Rush' width='400'>";
crownRush.labels.push(unity);
crownRush.labels.push(cSharp);

crownRush.subjects.push(new Subject(
    "Summary",
    [
        "Crown Rush is my first online multiplayer game I ever made. At the time, I wanted to get into making online multiplayer games more, and so I started this project for the purpose of learning how to do so.",
        "I was a huge Razer fan during this time too, and so alongside learning to how make an online multiplayer game, I also wanted to use this project to figure out how to include Razer Chroma RGB animations to the Razer hardware I had.",
    ]
));

crownRush.subjects.push(new Subject(
    "Photon PUN2",
    [
        "To add online multiplayer, I chose to learn Photon PUN2. Player objects were instantiated using PhotonNetwork.Instantiate(), and would use transform views to synchronize their positions. RPC functions were used for clients to damage each other.",
        "Because this was my first time making an online multiplayer game, I faced a few challenges. For example, there was supposed to be weapons on the ground that players could grab, but they were very buggy on other client's screens. Swords would be facing the opposite direction to what the welder was facing, or the weapon would appear in another player's hand, opposed to what another client would see. Nonetheless, this project was very valuable and I was very delighted to get the hang of making my first game I could play with others online."
    ]
));

crownRush.subjects.push(new Subject(
    "UnityNativeChromaSDK",
    [
        "To setup Razer Chroma RGB animations to this game, I installed the UnityNativeChromaSDK package to the Unity project. Razer devices would light up in different colors depending on what team the client was assigned to. A unique animation would also play whenever the client's player dies.",
        "Razer Chroma animation files could be created with a tool in Unity, which would capture visuals on the screen. To create the death animation, a particle system was made with red particles. This would be recorded on the screen capture tool.",
        "Other simple animations were created with an external tool provided by Razer, which would be imported into the Unity project.",
    ]
));

crownRush.subjects.push(new Subject(
    "Showcase Video",
    [
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/JNBjHjIuhFU?si=T93GrAH3SCCyNiwv" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>',
        'This is a showcase video that shows the final build of the game, playable on Itch.io.',
    ]
));