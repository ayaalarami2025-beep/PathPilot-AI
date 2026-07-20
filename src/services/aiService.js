import { careerCatalog, learningResources } from "../data/careers";
import * as provider from "./aiProvider";


const getAnalysisKey = () => {

    try {

        const profile = JSON.parse(
            localStorage.getItem("pathpilot-ai-profile") || "{}"
        );


        if (profile && profile.fullName) {

            return `pathpilot-ai-analysis-${profile.fullName}`;

        }


    } catch (error) {

        console.log(error);

    }


    return "pathpilot-ai-analysis";

};




const normalize = value =>
    (value || "").toLowerCase();



const tokens = profile => [

        profile.skills,
        profile.programmingLanguages,
        profile.technicalSkills,
        profile.softSkills,
        profile.interests,
        profile.goals

    ]
    .join(",")
    .split(",")
    .map(x => normalize(x.trim()))
    .filter(Boolean);





function scoreCareer(career, profile) {


    const profileTokens = tokens(profile);


    const matches = career.required.filter(skill =>

        profileTokens.some(token =>

            token.includes(normalize(skill)) ||
            normalize(skill).includes(token)

        )

    );



    const interestBoost =
        normalize(
            profile.interests + profile.goals
        )
        .includes(
            career.title.split(" ")[0].toLowerCase()
        ) ?
        7 :
        0;



    return Math.min(
        96,
        Math.max(
            58,
            64 + matches.length * 7 + interestBoost
        )
    );


}






export async function analyzeProfile(profile) {


    if (
        import.meta.env.VITE_OPENROUTER_KEY) {


        try {


            const [
                careerResult,
                profileResult
            ] = await Promise.all([

                provider.recommendCareers(profile),

                provider.analyzeCareerProfile(profile)

            ]);



            const careers = careerResult.careers.map(
                (career, index) => ({

                    ...career,

                    id: career.id ||
                        career.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-"),


                    current: career.current || [],


                    missing: career.missing || [],


                    score: Number(career.score) || 0,


                    color: [
                        "violet",
                        "sky",
                        "indigo",
                        "emerald",
                        "blue"
                    ][index % 5]

                })

            );




            const analysis = {


                careers,


                strengths: profileResult.strengths || [],


                weaknesses: profileResult.weaknesses || [],


                advice: profileResult.advice ||
                    "Choose one career direction and build a focused project this month.",


                level: profileResult.level ||
                    "Beginner",


                estimatedTime: profileResult.estimatedTime ||
                    "6–9 months",


                generatedAt: new Date().toISOString(),


                source: "openrouter"

            };



            localStorage.setItem(

                getAnalysisKey(),

                JSON.stringify(analysis)

            );



            return analysis;



        } catch (error) {

            console.warn(
                "OpenRouter unavailable; using mock analysis.",
                error
            );

        }


    }





    const profileTokens = tokens(profile);



    const careers = careerCatalog.map(career => {


            const score =
                scoreCareer(
                    career,
                    profile
                );



            const current =
                career.required.filter(skill =>

                    profileTokens.some(token =>

                        token.includes(normalize(skill)) ||

                        normalize(skill).includes(token)

                    )

                );



            const missing =
                career.required.filter(skill =>

                    !current.includes(skill)

                );



            return {

                ...career,

                score,

                current,

                missing,


                why:

                    current.length

                    ?

                    `Your experience in ${current.slice(0,2).join(" and ")} creates a strong starting point for this path.`

                    :

                    `Your interests and career goals make this a promising direction to explore.`


            };


        })
        .sort(
            (a, b) => b.score - a.score
        );





    const strengths = [

        ...new Set(profileTokens)

    ]

    .slice(0, 5)

    .map(
        x =>
        x.replace(
            /\b\w/g,
            c => c.toUpperCase()
        )
    );






    const analysis = {


        careers,


        strengths:

            strengths.length

            ?

            strengths

            :

            [
                "Curiosity",
                "Growth mindset",
                "Problem solving"
            ],



        weaknesses:

            careers[0].missing.slice(0, 3),


        advice:

            careers[0].missing.length

            ?

            `Focus on ${careers[0].missing.slice(0,2).join(" and ")} first, then prove your skills through one focused project.`

            :

            `Your profile already matches ${careers[0].title}. Strengthen your portfolio by building real projects and documenting your skills.`,



        level:

            Number(profile.yearsExperience || 0) >= 4

            ?

            "Advanced"

            :

            Number(profile.yearsExperience || 0) >= 1

            ?

            "Intermediate"

            :

            "Beginner",



        estimatedTime: "6–9 months",



        generatedAt: new Date().toISOString(),



        source: "mock"


    };





    localStorage.setItem(

        getAnalysisKey(),

        JSON.stringify(analysis)

    );



    return analysis;


}








export async function analyzeSkills(profile) {

    const analysis =
        await analyzeProfile(profile);


    return {

        strengths: analysis.strengths,


        weaknesses: analysis.weaknesses

    };

}







export async function recommendCareers(profile) {

    const analysis =
        await analyzeProfile(profile);


    return analysis.careers;

}








export async function generateSkillGap(profile, careerId) {


    const analysis =
        await analyzeProfile(profile);



    const career =
        analysis.careers.find(
            item => item.id === careerId
        ) ||
        analysis.careers[0];



    return {

        career: career.title,


        currentSkills: career.current,


        missingSkills: career.missing,


        readiness: career.score

    };


}








export async function generateRoadmap(profile, careerId) {


    const analysis =
        await analyzeProfile(profile);



    const career =
        analysis.careers.find(
            item => item.id === careerId
        ) ||
        analysis.careers[0];



    if (
        import.meta.env.VITE_OPENROUTER_KEY
    ) {

        try {


            const result =
                await provider.generateLearningRoadmap(
                    profile,
                    career.title
                );



            if (
                result &&
                result.roadmap
            ) {

                return result.roadmap;

            }


        } catch (error) {


            console.warn(
                "AI roadmap failed, using fallback",
                error
            );


        }

    }




    return [

        {
            month: 1,

            phase: "Learn fundamentals",

            skills: career.missing.slice(0, 2).join(" and ") ||
                career.required.slice(0, 2).join(" and "),

            project: `Complete beginner projects for ${career.title}`

        },


        {
            month: 2,

            phase: "Build practical projects",

            skills: career.required.slice(0, 3).join(" and "),

            project: `Build a real ${career.title} project`

        },


        {
            month: 3,

            phase: "Create portfolio",

            skills: "Documentation, GitHub, Resume",

            project: "Publish projects and create portfolio"

        },


        {
            month: 4,

            phase: "Apply and improve",

            skills: "Interview preparation",

            project: "Apply for internships and entry roles"

        }

    ];


}












export function getAnalysis() {


    try {


        return JSON.parse(

            localStorage.getItem(
                getAnalysisKey()
            )

        );


    } catch {


        return null;


    }


}







export function getResource(skill) {

    return (

        learningResources[skill]

        ||

        `Search a practical ${skill} beginner course`

    );

}







export async function askCareerAssistant(
    question,
    profile,
    analysis
) {



    if (
        import.meta.env.VITE_OPENROUTER_KEY) {


        try {


            return await provider.chatWithAssistant(
                question,
                profile
            );


        } catch (error) {

            console.warn(
                "Assistant fallback enabled.",
                error
            );

        }


    }




    const q =
        normalize(question);



    const top =
        analysis &&
        analysis.careers &&
        analysis.careers[0] ||
        careerCatalog[0];





    if (
        q.includes("what career") ||
        q.includes("career fits")
    ) {


        return `Your strongest current match is ${top.title} (${top.score}% compatibility). ${top.why} Start by exploring a small project that uses ${top.required.slice(0,2).join(" and ")}.`;


    }





    if (
        q.includes("learn next") ||
        q.includes("what should i learn")
    ) {


        return `Learn ${top.missing?.[0] || top.required[0]} next. It is one of the highest-impact skills for ${top.title}; pair it with a small, public project so your learning becomes proof of ability.`;


    }





    if (
        q.includes("cybersecurity")
    ) {


        return "Start with networking and Linux, then learn security fundamentals through hands-on labs. Build a safe home-lab write-up and document what you learned.";


    }




    return `Based on your goal of ${profile?.goals || "building a clear career direction"}, I would prioritize one target role, two core skills, and one portfolio project. Your current best-fit route is ${top.title}. What part would you like to plan together?`;

}