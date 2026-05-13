
import heroBanner from "../src/assets/images/homepage-hero-banner-1.webp";
import restPlan from "../src/assets/images/4-Week-Nutrition-Reset-Plan.webp";
import LifestyleNutritionPlan from "../src/assets/images/8-Week-Lifestyle-Nutrition-Plan.webp";
import HealthTransformation from "../src/assets/images/12-Week-Health-Transformation.webp";


const stats = [
    { value: "1.2K +", label: "Happy Clients" },
    { value: "10+", label: "Years Experience" },
    { value: "98%", label: "Client Satisfaction" },
];

function Home() {
    return (
        <>
            <section className="hero-banner" style={{ backgroundImage: `url(${heroBanner})` }}>
                <div className="hero-content">
                    <div className="hero-copy">
                        <h1>Transform Your Health Through Personalized Nutrition</h1>
                        <p>
                            Work with a certified nutrition coach to build sustainable eating habits. Get a custom plan designed for your goals and lifestyle.
                        </p>
                        <div className="hero-actions">
                            <a href="/program-details" className="hero-btn hero-btn-primary">Get Started</a>
                            <a href="/program-details" className="hero-btn hero-btn-secondary">Learn More</a>
                        </div>
                    </div>

                    <div className="hero-stats" aria-label="Nutrivox results">
                        {stats.map((stat) => (
                            <div className="hero-stat" key={stat.label}>
                                <strong>{stat.value}</strong>
                                <span>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="NutritionCoachingPrograms">
                <div className="programs-header">
                    <h1 className="text-black">Nutrition Coaching Programs</h1>
                    <p>Choose a focused plan that matches your goals, routine, and pace.</p>
                </div>

                <div className="plans">
                    <div className="plan-card restPlan">
                        <img src={restPlan} alt="4 Week Nutrition Reset Plan" />
                        <h2 className="text-black">4 Week Nutrition Reset Plan</h2>
                        <p className="text-black">This program focused on improving daily eating habits and building consistency.</p>
                    </div>

                    <div className="plan-card LifestyleNutritionPlan">
                        <img src={LifestyleNutritionPlan} alt="8 Week Lifestyle Nutrition Plan" />
                        <h2 className="text-black">8 Week Lifestyle Nutrition Plan</h2>
                        <p className="text-black">A structured program to help establish balanced meals and sustainable routines.</p>
                    </div>

                    <div className="plan-card HealthTransformation">
                        <img src={HealthTransformation} alt="12 Week Health Transformation" />
                        <h2 className="text-black">12 Week Health Transformation</h2>
                        <p className="text-black">A long-term coaching program designed for deeper nutrition improvements.</p>
                    </div>
                </div>
                <div className="plans-actions">
                    <a href="/coaching-plans" className="hero-btn hero-btn-primary">View Coaching Plans</a>
                </div>
            </section>
            <hr></hr>
        </>
    )
}

export default Home
