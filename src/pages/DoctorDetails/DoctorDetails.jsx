import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./DoctorDetails.css";
import Card from "../../components/Card/Card";
import Avatar from "../../components/Avatar/Avatar";
import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import Loader from "../../components/Loader/Loader";
import EmptyState from "../../components/EmptyState/EmptyState";
import { getDoctorById } from "../../services/doctorService";


const DoctorDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDoctorDetails();
    }, [id]);

    const loadDoctorDetails = async () => {
        try {
            setLoading(true);
            const response = await getDoctorById(id);
            setDoctor(response);
        } catch (error) {
            console.error(error);
            setError("Unable to load doctor details.");
        } finally {
            setLoading(false);
        }
    };

    const handleBookAppointment = () => {
        navigate(`/appointments/book/${doctor.id}`);
    };

    if (loading) {
        return <Loader />;
    }

    if (error || !doctor) {
        return (
            <EmptyState
                message={
                    error || "Doctor not found."
                }
            />
        );
    }

    return (
        <div className="doctor-details-page">
            <Card>
                <div className="doctor-profile">
                    <Avatar
                        src={doctor.image}
                        alt={doctor.name}
                        size="large"
                    />

                    <div className="doctor-info">
                        <h1>
                            {doctor.name}
                        </h1>

                        <Badge
                            text={doctor.specialization}
                            variant="primary"
                        />

                        <p>
                            <strong>
                                Experience:
                            </strong>{" "}
                            {doctor.experience} Years
                        </p>

                        <p>
                            <strong>
                                Hospital:
                            </strong>{" "}
                            {doctor.hospital}
                        </p>

                        <p>
                            <strong>
                                Location:
                            </strong>{" "}
                            {doctor.location}
                        </p>

                        <p>
                            <strong>
                                Consultation Fee:
                            </strong>{" "}
                            ₹{doctor.fees}
                        </p>

                        <p>
                            <strong>
                                Rating:
                            </strong>{" "}
                            ⭐ {doctor.rating}
                        </p>

                        <p>
                            <strong>
                                Availability:
                            </strong>{" "}

                            <Badge
                                text={
                                    doctor.available
                                        ? "Available"
                                        : "Unavailable"
                                }

                                variant={
                                    doctor.available
                                        ? "success"
                                        : "danger"
                                }
                            />
                        </p>
                    </div>
                </div>
            </Card>

            <Card>
                <div className="doctor-about">
                    <h2>
                        About Doctor
                    </h2>
                    <p>
                        {doctor.about}
                    </p>
                </div>
            </Card>

            <Button
                variant="success"
                onClick={handleBookAppointment}
                disabled={!doctor.available}
            >
                {
                    doctor.available
                        ? "Book Appointment"
                        : "Not Available"
                }
            </Button>
        </div>
    );
};

export default DoctorDetails;