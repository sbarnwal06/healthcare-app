import React from 'react'
import { useEffect, useState, useMemo } from "react";

import "./Doctors.css";

import Card from "../../components/Card/Card";
import Avatar from "../../components/Avatar/Avatar";
import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import Loader from "../../components/Loader/Loader";
import EmptyState from "../../components/EmptyState/EmptyState";
import SearchBar from "../../components/SearchBar/SearchBar";
import Select from "../../components/Select/Select";

import { getDoctors } from "../../services/doctorService";

import { useNavigate } from "react-router-dom";

const Doctors = () => {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(data);
    }
    catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const matchName = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchSpecialization =
      specialization === "" ||
      doctor.specialization === specialization;
    return matchName && matchSpecialization;
  });

  // Dynamically build specialization options from the doctors data
  const specializationOptions = useMemo(() => {
    const uniqueSpecializations = [
      ...new Set(doctors.map((doctor) => doctor.specialization)),
    ].filter(Boolean); // remove null/undefined/empty values

    uniqueSpecializations.sort(); // optional: keep dropdown alphabetically ordered

    return [
      { label: "All", value: "" },
      ...uniqueSpecializations.map((spec) => ({
        label: spec,
        value: spec,
      })),
    ];
  }, [doctors]);

  return (
    <div className="doctors-page">
      {/* {loading ? (
        <Loader />
      ) : (
        <> */}
          <h1>Doctors</h1>
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Doctor..."
          />
          <Select
            name="specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            options={specializationOptions}
          />
          {
            filteredDoctors.length === 0 ? (
              <EmptyState
                message="No Doctors Found."
              />
            ) : (
              <div className="doctor-grid">

                {
                  filteredDoctors.map((doctor) => (

                    <Card key={doctor.id}>

                      <Avatar
                        src={doctor.image}
                        alt={doctor.name}
                        size="large"
                      />

                      <h2>{doctor.name}</h2>

                      <p>{doctor.specialization}</p>

                      <p>
                        <strong>Experience:</strong>{" "}
                        {doctor.experience} Years
                      </p>

                      <p>
                        <strong>Hospital:</strong>{" "}
                        {doctor.hospital}
                      </p>

                      <p>
                        <strong>Fees:</strong> ₹{doctor.fees}
                      </p>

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
                      <Button
                        onClick={() =>
                          navigate(`/doctor/${doctor.id}`)
                        }
                      >
                        View Details
                      </Button>
                    </Card>
                  ))
                }
              </div>
            )
          }
        {/* </>
      )} */}
    </div>
  );
}

export default Doctors