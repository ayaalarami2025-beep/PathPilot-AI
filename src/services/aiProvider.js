const ENDPOINT =
    "https://openrouter.ai/api/v1/chat/completions";


const model =
    import.meta.env.VITE_OPENROUTER_MODEL ||
    "openrouter/free";





function profileContext(profile = {}) {


    return JSON.stringify({

        education: profile.educationLevel || "",

        fieldOfStudy: profile.fieldOfStudy || "",

        skills: profile.skills || "",

        programmingLanguages: profile.programmingLanguages || "",

        technicalSkills: profile.technicalSkills || "",

        softSkills: profile.softSkills || "",

        interests: profile.interests || "",

        careerGoals: profile.goals || "",

        yearsExperience: profile.yearsExperience || ""

    });

}









async function requestJson(instruction, profile) {


    const key =
        import.meta.env.VITE_OPENROUTER_KEY;



    if (!key) {

        throw new Error(
            "VITE_OPENROUTER_KEY is not configured"
        );

    }




    const response = await fetch(
        ENDPOINT, {

            method: "POST",

            headers: {

                Authorization: `Bearer ${key}`,

                "Content-Type": "application/json",

                "X-OpenRouter-Title": "PathPilot AI"

            },


            body: JSON.stringify({

                model: model,

                temperature: 0.35,


                response_format: {

                    type: "json_object"

                },


                messages: [

                    {

                        role: "system",

                        content: "You are PathPilot AI career coach. Return only JSON."

                    },


                    {

                        role: "user",

                        content:

                            instruction +

                            "\n\nCareer Profile:\n" +

                            profileContext(profile)

                    }

                ]

            })

        }

    );





    if (!response.ok) {


        throw new Error(
            "OpenRouter error " + response.status
        );


    }




    const data =
        await response.json();




    let content = "";



    if (
        data &&
        data.choices &&
        data.choices.length > 0 &&
        data.choices[0].message
    ) {


        content =
            data.choices[0]
            .message
            .content;

    }




    if (!content) {


        throw new Error(
            "No AI response"
        );


    }



    content =
        content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();



    return JSON.parse(content);


}









export function analyzeCareerProfile(profile) {


    return requestJson(

        `
Analyze this career profile.

Return:

{
strengths:[],
weaknesses:[],
level:"",
estimatedTime:"",
advice:""
}
        `,

        profile

    );


}









export function recommendCareers(profile) {


    return requestJson(

        `
Recommend exactly 5 technology careers.

Return:

{
careers:[
{
id:"",
title:"",
score:0,
why:"",
required:[],
missing:[],
time:"",
future:""
}
]
}

Scores must be between 0 and 100.
        `,

        profile

    );


}









export function generateSkillGap(
    profile,
    targetCareer
) {


    return requestJson(

        `
Analyze skill gaps for:

${targetCareer}


Return:

{
career:"",
currentSkills:[],
missingSkills:[],
priorities:[],
readiness:0
}

        `,

        profile

    );


}









export async function generateLearningRoadmap(profile, career) {

    return requestJson(

        `
Create a practical 4 month roadmap for the career:
${career}

Return ONLY JSON:

{
"roadmap":[
{
"month":1,
"phase":"string",
"skills":"string",
"project":"string"
},
{
"month":2,
"phase":"string",
"skills":"string",
"project":"string"
},
{
"month":3,
"phase":"string",
"skills":"string",
"project":"string"
},
{
"month":4,
"phase":"string",
"skills":"string",
"project":"string"
}
]
}

`,

        profile

    );

}









export async function chatWithAssistant(
    message,
    profile,
    analysis,
    history
) {


    const key =
        import.meta.env.VITE_OPENROUTER_KEY;



    if (!key) {

        throw new Error(
            "VITE_OPENROUTER_KEY is not configured"
        );

    }



    let career = null;



    if (
        analysis &&
        analysis.careers &&
        analysis.careers.length > 0
    ) {

        career =
            analysis.careers[0];

    }






    const context = {


        profile: profileContext(profile),


        career: career ? {

            title: career.title,

            score: career.score,

            required: career.required,

            missing: career.missing

        }

            :

            "No career selected",



        strengths: analysis &&
            analysis.strengths ?

            analysis.strengths

            :

            [],



        weaknesses: analysis &&
            analysis.weaknesses ?

            analysis.weaknesses

            :

            []

    };






    let messages = [

        {

            role: "system",

            content:

                `
You are PathPilot AI.

You are a professional career mentor.

Help with:
- career choices
- learning plans
- projects
- interviews
- skills

Use this profile:

${JSON.stringify(
    context,
    null,
    2
)}

Give practical answers.
`

        }

    ];






    if (history && history.length > 0) {


        history.forEach(item => {


            messages.push({

                role: item.role,

                content: item.content

            });


        });


    }







    messages.push({

        role: "user",

        content: message

    });









    const response =
        await fetch(

            ENDPOINT,

            {

                method: "POST",


                headers: {

                    Authorization: `Bearer ${key}`,

                    "Content-Type": "application/json",

                    "X-OpenRouter-Title": "PathPilot AI"

                },


                body: JSON.stringify({

                    model: model,

                    temperature: 0.65,

                    messages: messages

                })

            }

        );







    if (!response.ok) {


        throw new Error(
            "OpenRouter error " +
            response.status
        );


    }






    const data =
        await response.json();




    let answer = "";



    if (
        data &&
        data.choices &&
        data.choices.length > 0 &&
        data.choices[0].message
    ) {


        answer =
            data.choices[0]
            .message
            .content;

    }





    return answer ||
        "I could not generate a response.";

}