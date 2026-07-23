import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./BookAppointments.css";

import Card from "../../components/Card/Card";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import Loader from "../../components/Loader/Loader";
import EmptyState from "../../components/EmptyState/EmptyState";

import { getDoctorById } from "../../services/doctorService";
import { createAppointment } from "../../services/appointmentService";

import useAuth from "../../hooks/useAuth";

const BookAppointment = () => {

    const { doctorId } = useParams();

    const navigate = useNavigate();

    const { user } = useAuth();

    const [doctor, setDoctor] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        date: "",
        time: "",
        symptoms: "",
    });

    const [submitting, setSubmitting] = useState(false);


    useEffect(() => {
        loadDoctor();
    }, [doctorId]);


    const loadDoctor = async () => {

        try {

            setLoading(true);

            const data = await getDoctorById(doctorId);

            setDoctor(data);

        } catch (error) {

            console.error(error);

            setError(
                "Unable to load doctor details."
            );

        } finally {

            setLoading(false);

        }

    };


    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setFormData((previousData) => ({

            ...previousData,

            [name]: value,

        }));

    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            setSubmitting(true);

            const appointmentData = {

                userId: user.id,

                patientName: user.name,

                doctorId: doctor.id,

                doctorName: doctor.name,

                specialization: doctor.specialization,

                date: formData.date,

                time: formData.time,

                symptoms: formData.symptoms,

                status: "Confirmed",

                createdAt:
                    new Date().toISOString(),

            };


            await createAppointment(
                appointmentData
            );


            navigate("/appointments");

        } catch (error) {

            console.error(
                "Appointment booking failed:",
                error
            );

        } finally {

            setSubmitting(false);

        }

    };


    if (loading) {

        return <Loader />;

    }


    if (error || !doctor) {

        return (

            <EmptyState
                message={
                    error ||
                    "Doctor not found."
                }
            />

        );

    }


    return (

        <div className="booking-page">

            <Card>

                <div className="doctor-summary">

                    <h1>
                        Book Appointment
                    </h1>

                    <h2>
                        {doctor.name}
                    </h2>

                    <p>
                        {doctor.specialization}
                    </p>

                    <p>
                        Consultation Fee:
                        ₹{doctor.fees}
                    </p>

                </div>

            </Card>


            <Card>

                <form
                    onSubmit={handleSubmit}
                >

                    <Input
                        label="Appointment Date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Appointment Time"
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                    />


                    <div className="textarea-group">

                        <label>
                            Symptoms
                        </label>

                        <textarea
                            name="symptoms"
                            value={
                                formData.symptoms
                            }
                            onChange={handleChange}
                            placeholder={
                                "Describe your symptoms"
                            }
                            required
                        />

                    </div>


                    <Button
                        type="submit"
                        variant="success"
                        disabled={submitting}
                    >

                        {
                            submitting
                                ? "Booking..."
                                : "Confirm Appointment"
                        }
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default BookAppointment;