const calculateBtn = document.getElementById("calculateBtn");
const loginModal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeBtn");
const loginBtn = document.getElementById("loginBtn");
const result = document.getElementById("result");

if(calculateBtn){
    calculateBtn.addEventListener("click", function(){
        loginModal.style.display = "flex";
    });

    closeBtn.addEventListener("click", function(){

        loginModal.style.display = "none";

    });

    loginBtn.addEventListener("click", function(){

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        if(email=="" || password=="")
        {
            alert("Please enter Gmail and Password");
            return;
        }

        loginModal.style.display = "none";

        let height = document.getElementById("height").value / 100;
        let weight = document.getElementById("weight").value;

        if (height == 0 || weight == "") { 
        alert("Please enter height and weight.");
        return;
        }

        let bmi = weight / (height * height);
        let status="";
        if(bmi<18.5)
            status="Underweight";
        else if(bmi<25)
            status="Normal Weight";
        else if(bmi<30)
            status="Overweight";
        else
            status="Obese";

        result.innerHTML="Your BMI is <b>"+bmi.toFixed(1)+"</b><br>"+status;

    });

}
function showDiet(){

    const goal = document.getElementById("goalSelect").value;
    const diet = document.getElementById("dietPlan");

    if(goal==""){
        alert("Please select a fitness goal.");
        return;
    }

    diet.style.display="block";

    if(goal=="loss"){

        diet.innerHTML=`
        <h2>Weight Loss Diet Plan</h2>
        <h3>🥣 Breakfast</h3>
        <ul>
            <li>Oats with milk</li>
            <li>1 Apple</li>
            <li>Green Tea</li>
        </ul>

        <h3>🍛 Lunch</h3>
        <ul>
            <li>Brown Rice</li>
            <li>Dal</li>
            <li>Mixed Salad</li>
        </ul>

        <h3>🍎 Evening Snack</h3>
        <ul>
            <li>Seasonal Fruits</li>
            <li>Handful of Almonds</li>
        </ul>

        <h3>🍽 Dinner</h3>
        <ul>
            <li>Grilled Paneer</li>
            <li>Boiled Vegetables</li>
        </ul>

        <h3>💧 Water Intake</h3>
        <p>Drink at least 3 litres of water daily.</p>

        `;
    }

    else if(goal=="gain"){

        diet.innerHTML=`

        <h2>Muscle Gain Diet Plan</h2>

        <h3>🥣 Breakfast</h3>
        <ul>
            <li>Paneer Sandwich</li>
            <li>Banana</li>
            <li>Milk</li>
        </ul>

        <h3>🍛 Lunch</h3>
        <ul>
            <li>Rice</li>
            <li>Paneer Curry</li>
            <li>Curd</li>
        </ul>

        <h3>🥜 Evening Snack</h3>
        <ul>
            <li>Peanut Butter Toast</li>
            <li>Dry Fruits</li>
        </ul>

        <h3>🍽 Dinner</h3>
        <ul>
            <li>Chapati</li>
            <li>Dal</li>
            <li>Vegetables</li>
        </ul>

        <h3>💧 Water Intake</h3>
        <p>Drink 3–4 litres of water daily.</p>

        `;
    }

    else{

        diet.innerHTML=`

        <h2>Maintain Fitness Diet Plan</h2>

        <h3>🥣 Breakfast</h3>
        <ul>
            <li>Poha</li>
            <li>Milk</li>
            <li>Fruit</li>
        </ul>

        <h3>🍛 Lunch</h3>
        <ul>
            <li>Chapati</li>
            <li>Dal</li>
            <li>Vegetables</li>
        </ul>

        <h3>🥜 Evening Snack</h3>
        <ul>
            <li>Fruit Juice</li>
            <li>Nuts</li>
        </ul>

        <h3>🍽 Dinner</h3>
        <ul>
            <li>Light Homemade Meal</li>
            <li>Salad</li>
        </ul>

        <h3>💧 Water Intake</h3>
        <p>Drink around 2.5–3 litres of water daily.</p>

        `;
    }

}
// ==========================
// Login Page
// ==========================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit",function(e){

        e.preventDefault();
        const email=document.getElementById("email").value;
        const password=document.getElementById("password").value;

        if(email==="" || password===""){
            alert("Please fill all fields.");
            return;
        }

        // Save login status

        localStorage.setItem("isLoggedIn","true");
        localStorage.setItem("userEmail",email);
        alert("Login Successful!");
        window.location.href="index.html";

    });

}
// ===============================
// Programs Page Navigation
// ===============================

const bmiSection = document.getElementById("bmiSection");

if (bmiSection) {

    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const menu = document.getElementById("programMenu");

    const sections = {
    bmi: document.getElementById("bmiSection"),
    nutrition: document.getElementById("nutritionSection"),
    workout: document.getElementById("workoutSection"),
    yoga: document.getElementById("yogaSection"),
    cardio: document.getElementById("cardioSection")
};

    for (let key in sections) {

        if (sections[key]) {
            sections[key].classList.remove("active");
        }

    }

    if(type && sections[type]){

    menu.classList.remove("active");

    sections[type].classList.add("active");

    }
    else{

    menu.classList.add("active");

    }

}

// =======================================
// STRENGTH TRAINING PLANNER
// =======================================

function showWorkout(){

    const goal = document.getElementById("workoutGoal").value;
    const level = document.getElementById("workoutLevel").value;
    const plan = document.getElementById("workoutPlan");

    if(goal === "" || level === ""){

        alert("Please select both Goal and Experience Level.");
        return;

    }
    let title = "";
    let workout = "";

    // ================= Muscle Gain =================

    if(goal === "muscle"){

        title = "Muscle Gain Workout";

        if(level === "beginner"){

            workout = `
                <h3>Monday & Thursday</h3>
                <ul>
                    <li>Push-ups - 3 × 10</li>
                    <li>Bodyweight Squats - 3 × 12</li>
                    <li>Dumbbell Rows - 3 × 10</li>
                    <li>Plank - 30 sec × 3</li>
                </ul>

                <h3>Tuesday & Friday</h3>
                <ul>
                    <li>Walking Lunges - 3 × 12</li>
                    <li>Shoulder Press - 3 × 10</li>
                    <li>Bicep Curls - 3 × 12</li>
                </ul>
                <p><strong>Rest:</strong> Wednesday & Sunday</p>
            `;

        }

        else if(level === "intermediate"){

            workout = `
                <ul>
                    <li>Bench Press - 4 × 10</li>
                    <li>Incline Dumbbell Press - 3 × 12</li>
                    <li>Pull-ups - 3 × 8</li>
                    <li>Barbell Squats - 4 × 10</li>
                    <li>Deadlift - 3 × 8</li>
                    <li>Plank - 60 sec × 3</li>
                </ul>
            `;
        }
        else{
            workout = `
                <ul>
                    <li>Bench Press - 5 × 8</li>
                    <li>Deadlift - 5 × 5</li>
                    <li>Barbell Rows - 4 × 10</li>
                    <li>Overhead Press - 4 × 8</li>
                    <li>Pull-ups - 4 × 10</li>
                    <li>Hanging Leg Raises - 3 × 15</li>
                </ul>
            `;
        }
    }

    // ================= Strength =================

    else if(goal === "strength"){
        title = "Strength Training Plan";
        if(level === "beginner"){
            workout = `
                <ul>
                    <li>Push-ups - 3 × 10</li>
                    <li>Squats - 3 × 12</li>
                    <li>Glute Bridge - 3 × 15</li>
                    <li>Plank - 30 sec</li>
                </ul>
            `;
        }
        else if(level === "intermediate"){
            workout = `
                <ul>
                    <li>Bench Press - 4 × 8</li>
                    <li>Deadlift - 4 × 6</li>
                    <li>Military Press - 3 × 10</li>
                    <li>Pull-ups - 3 × 8</li>
                </ul>
            `;
        }

        else{
            workout = `
                <ul>
                    <li>Heavy Squats - 5 × 5</li>
                    <li>Heavy Deadlift - 5 × 5</li>
                    <li>Weighted Pull-ups - 4 × 8</li>
                    <li>Farmer Walk - 3 Rounds</li>
                </ul>
            `;
        }
    }

    // ================= Weight Loss =================

    else{
        title = "Weight Loss Workout";
        if(level === "beginner"){
            workout = `
                <ul>
                    <li>Brisk Walk - 20 min</li>
                    <li>Jumping Jacks - 3 × 20</li>
                    <li>Bodyweight Squats - 3 × 15</li>
                    <li>Mountain Climbers - 3 × 20 sec</li>
                </ul>
            `;
        }
        else if(level === "intermediate"){
            workout = `
                <ul>
                    <li>Jogging - 25 min</li>
                    <li>Burpees - 3 × 12</li>
                    <li>Push-ups - 3 × 15</li>
                    <li>High Knees - 3 × 40 sec</li>
                </ul>
            `;
        }
        else{
            workout = `
                <ul>
                    <li>HIIT - 30 min</li>
                    <li>Burpees - 4 × 15</li>
                    <li>Jump Squats - 4 × 15</li>
                    <li>Mountain Climbers - 4 × 45 sec</li>
                    <li>Running - 20 min</li>
                </ul>
            `;
        }
    }
    plan.innerHTML = `
        <h2>${title}</h2>
        ${workout}
    `;
    plan.classList.add("show");
}

// ================= Contact Form =================

const contactForm = document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListener("submit",function(e){
        e.preventDefault();
        alert("Thank you! Your message has been sent successfully.");
        contactForm.reset();
    });
}

// =======================================
// YOGA RECOMMENDATION
// =======================================

const yogaCards = document.querySelectorAll(".yoga-problem");
const yogaResult = document.getElementById("yogaResult");
const yogaData = {
    backpain: {
        title: "Yoga for Back Pain",
        poses: [
            {
                name: "Bhujangasana (Cobra Pose)",
                benefits: "Strengthens the spine and reduces lower back stiffness.",
                duration: "Hold for 20-30 seconds, repeat 3 times.",
                precaution: "Avoid if you have a recent back injury."
            },
            {
                name: "Balasana (Child's Pose)",
                benefits: "Relaxes back muscles and improves flexibility.",
                duration: "Hold for 1 minute.",
                precaution: "Avoid if you have a knee injury."
            }
        ]
    },
    neckpain: {
        title: "Yoga for Neck Pain",
        poses: [
            {
                name: "Marjaryasana (Cat Pose)",
                benefits: "Relieves neck and spine stiffness.",
                duration: "10 repetitions.",
                precaution: "Move slowly and avoid jerky movements."
            },
            {
                name: "Bitilasana (Cow Pose)",
                benefits: "Improves posture and neck flexibility.",
                duration: "30 seconds × 3.",
                precaution: "Keep breathing normally."
            }
        ]
    },
    stress: {
        title: "Yoga for Stress",
        poses: [
            {
                name: "Balasana (Child's Pose)",
                benefits: "Calms the mind and reduces stress.",
                duration: "2 minutes.",
                precaution: "Relax and breathe deeply."
            },
            {
                name: "Shavasana (Corpse Pose)",
                benefits: "Promotes complete body relaxation.",
                duration: "5-10 minutes.",
                precaution: "Lie comfortably without sleeping."
            }
        ]
    },
    anxiety: {
        title: "Yoga for Anxiety",
        poses: [
            {
                name: "Sukhasana",
                benefits: "Helps calm the nervous system.",
                duration: "5 minutes with deep breathing.",
                precaution: "Sit with a straight back."
            },
            {
                name: "Pranayama",
                benefits: "Improves breathing and reduces anxiety.",
                duration: "10 minutes.",
                precaution: "Practice in a quiet environment."
            }
        ]
    },
    sleep: {
        title: "Yoga for Better Sleep",
        poses: [
            {
                name: "Viparita Karani",
                benefits: "Relaxes the body and improves sleep quality.",
                duration: "5 minutes.",
                precaution: "Avoid immediately after meals."
            },
            {
                name: "Shavasana",
                benefits: "Helps your body relax before sleeping.",
                duration: "10 minutes.",
                precaution: "Focus on slow breathing."
            }
        ]
    },
    weightloss: {
        title: "Yoga for Weight Loss",
        poses: [
            {
                name: "Surya Namaskar",
                benefits: "Burns calories and improves flexibility.",
                duration: "10 rounds daily.",
                precaution: "Maintain proper posture."
            },
            {
                name: "Naukasana",
                benefits: "Strengthens core muscles.",
                duration: "20 seconds × 3.",
                precaution: "Avoid if you have severe back pain."
            }
        ]
    },
    diabetes: {
        title: "Yoga for Diabetes",
        poses: [
            {
                name: "Mandukasana",
                benefits: "Stimulates the pancreas.",
                duration: "30 seconds × 3.",
                precaution: "Avoid if you have knee pain."
            },
            {
                name: "Ardha Matsyendrasana",
                benefits: "Improves digestion and metabolism.",
                duration: "30 seconds each side.",
                precaution: "Do not twist forcefully."
            }
        ]
    },
    flexibility: {
        title: "Yoga for Better Flexibility",
        poses: [
            {
                name: "Trikonasana",
                benefits: "Improves body flexibility.",
                duration: "30 seconds each side.",
                precaution: "Do not overstretch."
            },
            {
                name: "Adho Mukha Svanasana",
                benefits: "Stretches the entire body.",
                duration: "45 seconds.",
                precaution: "Keep your back straight."
            }
        ]
    }
};

yogaCards.forEach(card => {

    card.addEventListener("click", function () {
        yogaCards.forEach(c => c.classList.remove("active"));
        this.classList.add("active");
        const problem = this.dataset.problem;
        const data = yogaData[problem];
        let html = `<h2>${data.title}</h2>`;
        data.poses.forEach(pose => {

            html += `
                <div style="margin-top:25px;">
                    <h3>${pose.name}</h3>
                    <p><strong>Benefits:</strong> ${pose.benefits}</p>
                    <p><strong>Duration:</strong> ${pose.duration}</p>
                    <p><strong>Precautions:</strong> ${pose.precaution}</p>
                </div>
            `;
        });
        yogaResult.innerHTML = html;
        yogaResult.classList.add("show");
    });
});
// =======================================
// CARDIO PLANNER
// =======================================

function showCardio(){

    const goal = document.getElementById("cardioGoal").value;
    const plan = document.getElementById("cardioPlan");
    if(goal===""){
        alert("Please select a fitness goal.");
        return;
    }
    let html="";
    if(goal==="weightloss"){
        html=`
        <h2>Weight Loss Cardio Plan</h2>
        <ul>
        <li>Brisk Walking - 30 minutes</li>
        <li>Jogging - 20 minutes</li>
        <li>Cycling - 25 minutes</li>
        <li>Jump Rope - 10 minutes</li>
        <li>Perform 5 days a week.</li>
        </ul>
        <p>
        This routine helps burn calories and supports healthy weight loss.
        </p>
        `;
    }
    else if(goal==="endurance"){
        html=`
        <h2>Endurance Cardio Plan</h2>
        <ul>
        <li>Running - 35 minutes</li>
        <li>Swimming - 30 minutes</li>
        <li>Cycling - 40 minutes</li>
        <li>Rowing - 20 minutes</li>
        <li>Perform 4-5 days a week.</li>
        </ul>
        <p>
        This routine gradually improves stamina and endurance.
        </p>
        `;
    }
    else if(goal==="heart"){
        html=`
        <h2>Heart Health Cardio Plan</h2>
        <ul>
        <li>Walking - 30 minutes</li>
        <li>Light Cycling - 25 minutes</li>
        <li>Swimming - 20 minutes</li>
        <li>Easy Jog - 15 minutes</li>
        <li>Perform 5 days a week.</li>
        </ul>
        <p>
        Moderate cardio improves heart health and circulation.
        </p>
        `;
    }
    else{
        html=`
        <h2>General Fitness Cardio Plan</h2>
        <ul>
        <li>Jogging - 20 minutes</li>
        <li>Jump Rope - 10 minutes</li>
        <li>Cycling - 20 minutes</li>
        <li>Walking - 15 minutes</li>
        <li>Perform 4 days a week.</li>
        </ul>
        <p>
        This routine helps maintain overall fitness and energy levels.
        </p>
        `;
    }
    plan.innerHTML=html;
    plan.classList.add("show");

}
// ==========================
// Hero Buttons
// ==========================

function getStarted(){
    window.location.href = "programs.html";
}

function learnMore(){

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

function openProgram(type){
    window.location.href = "programs.html?type=" + type;
}