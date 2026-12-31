import homeHero from "../../assets/homeHero.png";

function Hero() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src={homeHero} alt="Hero Image" className="mb-5"/>
                <h1 className="mt-5">Invest in everything</h1>
                <p>Online Platform to invest in stocks, derivatives, mutual funds, and more</p>
                <button className="p-2 btn btn-primary fs-5 mb-5" style={{width : "25%", margin : "0 auto"}} onClick={() => window.location.assign("/signup")}>Signup Now</button>
            </div>
        </div>
    );
}

export default Hero;    