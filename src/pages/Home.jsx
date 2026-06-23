import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsCards from "../components/StatsCards";
import RegistrationForm from "../components/RegistrationForm";
import ParticipantList from "../components/ParticipantList";
import Footer from "../components/Footer";

function Home() {
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    const savedData =
      localStorage.getItem("participants");

    console.log("Loaded:", savedData);

    if (savedData) {
      setParticipants(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    console.log("Saving:", participants);

    localStorage.setItem(
      "participants",
      JSON.stringify(participants)
    );
  }, [participants]);

  return (
    <>
      <Navbar />
      <Hero />

      <StatsCards participants={participants} />

      <RegistrationForm
        participants={participants}
        setParticipants={setParticipants}
      />

      <ParticipantList participants={participants} />

      <Footer />
    </>
  );
}

export default Home;