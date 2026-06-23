function StatCard({ title, value }) {

    return (

        <div className="col-md-3">

            <div
                className="card border-0 shadow-lg"
                style={{
                    borderRadius: "15px",
                }}
            >

                <div className="card-body">

                    <h6 className="text-muted">

                        {title}

                    </h6>

                    <h1 className="fw-bold text-primary">

                        {value}

                    </h1>

                </div>

            </div>

        </div>

    );

}

export default StatCard;