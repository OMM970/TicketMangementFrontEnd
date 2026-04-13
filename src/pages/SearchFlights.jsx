import { useState } from "react";
import API from "../services/api";

function SearchFlights() {
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState("");
    const [flights, setFlights] = useState([]);

    const handleSearch = async () => {
        if (!from || !to) {
            alert("Please enter source and destination");
            return;
        }

        if (from.length !== 3 || to.length !== 3) {
            alert("Enter valid airport codes (3 letters)");
            return;
        }

        if (from === to) {
            alert("Source and Destination cannot be same");
            return;
        }

        try {
            let params = {
                page: 0,
                size: 10,
                sortby: "flightDate",
                direction: "desc",
                source: from.toUpperCase(),
                destination: to.toUpperCase(),
            };

            // ✅ FIX: use date directly (no conversion)
            if (date) {
                params.fromDate = date;
                params.toDate = date;
            }

            const res = await API.get("/api/v1/inventory/getall", {

                params: params,
            });
            console.log("FULL RESPONSE:", res);
            console.log("DATA:", res.data);
            console.log("DATA.DATA:", res.data.data);
            console.log("DATA.CONTENT:", res.data.content);

            console.log("API RESPONSE:", res.data);

            // ✅ FIX: handle both cases
            setFlights(res.data.data || res.data.content || []);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>✈️ Flight Search</h2>

            <input
                placeholder="From (MAA)"
                value={from}
                maxLength={3}
                onChange={(e) => setFrom(e.target.value.toUpperCase())}
            />

            <input
                placeholder="To (DEL)"
                value={to}
                maxLength={3}
                onChange={(e) => setTo(e.target.value.toUpperCase())}
            />

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <button onClick={handleSearch}>Search</button>

            <div>
                {flights.length === 0 ? (
                    <p>No flights found</p>
                ) : (
                    flights.map((flight) => (
                        <div
                            key={flight.id}
                            style={{
                                border: "1px solid black",
                                margin: "10px",
                                padding: "10px",
                            }}
                        >
                            <p>{flight.source} → {flight.destination}</p>
                            <p><b>Date:</b> {flight.flightDate}</p>

                            <p>Economy Price: ₹{flight.economyPrice}</p>
                            <p>Business Price: ₹{flight.businessPrice}</p>


                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default SearchFlights;