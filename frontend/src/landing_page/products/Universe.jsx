import smallcaseLogo from "../../assets/smallcaseLogo.png";
import streakLogo from "../../assets/streakLogo.png";
import sensibullLogo from "../../assets/sensibullLogo.svg";
import zerodhaFundhouse from "../../assets/zerodhaFundhouse.png";
import goldenpiLogo from "../../assets/goldenpiLogo.png";
import dittoLogo from "../../assets/dittoLogo.png";
import { useNavigate } from "react-router-dom";

function Universe() {
    const navigate = useNavigate();
    return ( 
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p>
                    Extend your trading and investment experience even further with our
                    partner platforms
                </p>

                <div className="col-4 p-3 mt-5">
                    <img src={smallcaseLogo} style={{width : "50%"}}/>
                    <p className="text-small text-muted pt-2">Thematic investment platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={streakLogo} style={{width : "50%"}}/>
                    <p className="text-small text-muted pt-2">Algo & strategy Platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={sensibullLogo} style={{width : "50%"}}/>
                    <p className="text-small text-muted pt-2">Options trading platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={zerodhaFundhouse} style={{width : "50%"}}/>
                    <p className="text-small text-muted pt-2">Assest management</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={goldenpiLogo} style={{width : "50%"}}/>
                    <p className="text-small text-muted pt-2">Bonds trading platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={dittoLogo} style={{width : "40%"}}/>
                    <p className="text-small text-muted pt-2">Insurance</p>
                </div>

                <button className="p-2 btn btn-primary fs-5 mb-5 mt-5" style={{ width: "20%", margin: "0 auto" }} onClick={() => navigate("/signup")}>Signup Now</button>
            </div>
        </div>
    );
}

export default Universe;