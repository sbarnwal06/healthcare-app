import { useEffect, useState } from "react";

import "./Dashboard.css";

import useAuth from "../../hooks/useAuth";

import StatCard from "../../components/StatCard/StatCard";
import Table from "../../components/Table/Table";

import { getAppointments } from "../../services/appointmentService";


const Dashboard = () => {

    const { user } = useAuth();


    const [appointments, setAppointments] =
        useState([]);


    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        loadDashboard();

    }, []);


    const loadDashboard = async () => {

        try {

            const appointmentData =
                await getAppointments();


            /*
                Get only the logged-in user's appointments

                Example:

                logged-in user id = 1

                Only appointments with:

                userId = 1

                will be displayed
            */

            const userAppointments =
                appointmentData.filter(

                    (appointment) =>

                        appointment.userId === user?.id

                );


            setAppointments(

                userAppointments

            );


        } catch (error) {

            console.error(

                "Dashboard Error:",

                error

            );

        } finally {

            setLoading(false);

        }

    };


    if (loading) {

        return (

            <h2>
                Loading Dashboard...
            </h2>

        );

    }


    /*
        Calculate patient-specific statistics
    */


    const totalAppointments =
        appointments.length;


    const upcomingAppointments =
        appointments.filter(

            (appointment) =>

                appointment.status === "Confirmed"

        ).length;


    const cancelledAppointments =
        appointments.filter(

            (appointment) =>

                appointment.status === "Cancelled"

        ).length;


    const completedAppointments =
        appointments.filter(

            (appointment) =>

                appointment.status === "Completed"

        ).length;


    const statsConfig = [

        {

            title: "My Appointments",

            value: totalAppointments,

        },

        {

            title: "Upcoming",

            value: upcomingAppointments,

        },

        {

            title: "Completed",

            value: completedAppointments,

        },

        {

            title: "Cancelled",

            value: cancelledAppointments,

        },

    ];


    const appointmentColumns = [

        {

            title: "Doctor",

            key: "doctorName",

        },

        {

            title: "Specialization",

            key: "specialization",

        },

        {

            title: "Date",

            key: "date",

        },

        {

            title: "Time",

            key: "time",

        },

        {

            title: "Status",

            key: "status",

        },

    ];


    return (

        <div className="dashboard">


            {/* Dashboard Header */}

            <div className="dashboard-header">

                <h1>

                    Welcome,

                    {" "}

                    {user?.name}

                    {" "}

                    👋

                </h1>


                <p>

                    Manage your appointments

                    and healthcare easily.

                </p>

            </div>


            {/* Statistics */}

            <div className="stats-grid">


                {statsConfig.map(

                    (item) => (

                        <StatCard

                            key={

                                item.title

                            }

                            title={

                                item.title

                            }

                            value={

                                item.value

                            }

                        />

                    )

                )}


            </div>


            {/* Recent Appointments */}

            <div className="recent-appointments">


                <div className="section-header">

                    <h2>

                        My Recent Appointments

                    </h2>


                </div>


                {

                    appointments.length === 0

                        ? (

                            <p>

                                You have no appointments.

                            </p>

                        )

                        : (

                            <Table

                                columns={

                                    appointmentColumns

                                }

                                data={

                                    appointments

                                }

                            />

                        )

                }


            </div>


        </div>

    );

};


export default Dashboard;