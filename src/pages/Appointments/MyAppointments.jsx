import { useEffect, useState } from "react";

import "./MyAppointments.css";

import Card from "../../components/Card/Card";
import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import Loader from "../../components/Loader/Loader";
import EmptyState from "../../components/EmptyState/EmptyState";

import useAuth from "../../hooks/useAuth";

import {
    getUserAppointments,
    cancelAppointment,
} from "../../services/appointmentService";


const MyAppointments = () => {

    const { user } = useAuth();

    const [appointments, setAppointments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        loadAppointments();

    }, []);


    const loadAppointments = async () => {

        try {

            setLoading(true);

            const data =
                await getUserAppointments(
                    user.id
                );

            setAppointments(data);

        } catch (error) {

            console.error(
                "Failed to load appointments:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    const handleCancelAppointment = async (
        appointmentId
    ) => {

        try {

            await cancelAppointment(
                appointmentId
            );

            loadAppointments();

        } catch (error) {

            console.error(
                "Failed to cancel appointment:",
                error
            );

        }

    };


    if (loading) {

        return <Loader />;

    }


    return (

        <div className="appointments-page">

            <div className="appointments-header">

                <h1>
                    My Appointments
                </h1>

                <p>
                    Manage your upcoming
                    and previous appointments.
                </p>

            </div>


            {
                appointments.length === 0 ? (

                    <EmptyState
                        message={
                            "You don't have any appointments yet."
                        }
                    />

                ) : (

                    <div className="appointments-list">

                        {
                            appointments.map(
                                (appointment) => (

                                    <Card
                                        key={
                                            appointment.id
                                        }
                                    >

                                        <div className="appointment-card">

                                            <div className="appointment-info">

                                                <h2>
                                                    {
                                                        appointment.doctorName
                                                    }
                                                </h2>

                                                <p>
                                                    {
                                                        appointment.specialization
                                                    }
                                                </p>

                                                <p>
                                                    <strong>
                                                        Date:
                                                    </strong>{" "}

                                                    {
                                                        appointment.date
                                                    }
                                                </p>

                                                <p>
                                                    <strong>
                                                        Time:
                                                    </strong>{" "}

                                                    {
                                                        appointment.time
                                                    }
                                                </p>

                                                <p>
                                                    <strong>
                                                        Symptoms:
                                                    </strong>{" "}

                                                    {
                                                        appointment.symptoms
                                                    }
                                                </p>

                                            </div>


                                            <div className="appointment-actions">

                                                <Badge
                                                    text={
                                                        appointment.status
                                                    }
                                                    variant={
                                                        appointment.status ===
                                                        "Confirmed"
                                                            ? "success"
                                                            : appointment.status ===
                                                              "Cancelled"
                                                            ? "danger"
                                                            : "warning"
                                                    }
                                                />


                                                {
                                                    appointment.status !==
                                                        "Cancelled" && (

                                                        <Button
                                                            variant="danger"
                                                            onClick={() =>
                                                                handleCancelAppointment(
                                                                    appointment.id
                                                                )
                                                            }
                                                        >

                                                            Cancel Appointment

                                                        </Button>

                                                    )
                                                }

                                            </div>

                                        </div>

                                    </Card>

                                )
                            )
                        }

                    </div>

                )
            }

        </div>

    );

};


export default MyAppointments;