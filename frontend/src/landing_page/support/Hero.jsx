function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="pt-5 pb-3 px-5 d-flex justify-content-between align-items-center" id="supportWrapper">
        <h5 className="fw-normal m-0">Support Portal</h5>
        <a href="">Track Tickets</a>
      </div>

      <div className="row px-5 pt-3 pb-5 mx-2">
        <div className="col-6 p-3">
          <h1 className="fs-4 fw-normal mb-4">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            type="text"
            placeholder="Eg. how do I activate F&O, why is my order getting rejected.."
          />
          <div className="mt-3 d-flex flex-wrap gap-3">
            <a href="">Track account opening</a>
            <a href="">Track segment activation</a>
            <a href="">Intraday margins</a>
            <a href="">Kite user manual</a>
          </div>
        </div>

        <div className="col-6 p-3 ps-5">
          <h1 className="fs-4 fw-normal mb-3">Featured</h1>
          <ol className="ps-3">
            <li className="mb-2">
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS &amp; CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
