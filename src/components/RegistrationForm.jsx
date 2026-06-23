import { useState } from "react";

function RegistrationForm({
  participants,
  setParticipants,
}) {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      workshop: "",
    });

  const handleSubmit = (e) => {
    e.preventDefault();

    const exists = participants.some(
      (user) =>
        user.email.toLowerCase() ===
        formData.email.toLowerCase()
    );

    if (exists) {
      alert(
        "Participant already registered!"
      );
      return;
    }

  console.log("Submitting:", formData);



    setParticipants([
      ...participants,
      formData,
    ]);

    alert(
      "Registration Successful!"
    );


    console.log("Current participants:", participants);

    setFormData({
      name: "",
      email: "",
      phone: "",
      workshop: "",
    });
  };

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
    >
      <h2>
        Register For A Workshop
      </h2>

      <input
        type="text"
        placeholder="Full Name"
        required
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Email"
        required
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Phone"
        required
        value={formData.phone}
        onChange={(e) =>
          setFormData({
            ...formData,
            phone: e.target.value,
          })
        }
      />

      <select
        required
        value={formData.workshop}
        onChange={(e) =>
          setFormData({
            ...formData,
            workshop: e.target.value,
          })
        }
      >
        <option value="">
          Select Workshop
        </option>

        <option>
          React JS
        </option>

        <option>
          Cloud Computing
        </option>

        <option>
          AI & ML
        </option>
      </select>

      <button type="submit">
        Register Now
      </button>
    </form>
  );
}

export default RegistrationForm;