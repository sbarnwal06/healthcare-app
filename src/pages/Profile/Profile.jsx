import { useEffect, useState } from "react";

import "./Profile.css";

import useAuth from "../../hooks/useAuth";

import {
  getUserById,
  updateUser
} from "../../services/profileService";


const Profile = () => {


  const { user } = useAuth();


  const [profile, setProfile] =

    useState(null);


  const [loading, setLoading] =

    useState(true);


  const [isEditing, setIsEditing] =

    useState(false);


  const [formData, setFormData] =

    useState({

      name: "",

      phone: "",

      username: ""

    });


  const [message, setMessage] =

    useState("");


  useEffect(() => {


    loadProfile();


  }, []);


  const loadProfile = async () => {


    try {


      const userData =

        await getUserById(

          user.id

        );


      setProfile(userData);


      setFormData({

        name: userData.name,

        phone: userData.phone,

        username:

          userData.username

      });


    } catch (error) {


      console.error(

        "Profile Error:",

        error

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


    setFormData({

      ...formData,

      [name]: value

    });


  };


  const handleEdit = () => {


    setIsEditing(true);


    setMessage("");


  };


  const handleCancel = () => {


    setIsEditing(false);


    setMessage("");


    setFormData({

      name: profile.name,

      phone: profile.phone,

      username:

        profile.username

    });


  };


  const handleSubmit = async (

    event

  ) => {


    event.preventDefault();


    try {


      const updatedUser =

        await updateUser(

          user.id,

          {

            name:

              formData.name,

            phone:

              formData.phone

          }

        );


      setProfile(updatedUser);


      setIsEditing(false);


      setMessage(

        "Profile updated successfully!"

      );


    } catch (error) {


      console.error(

        "Update Profile Error:",

        error

      );


    }


  };


  if (loading) {


    return (

      <h2>

        Loading Profile...

      </h2>

    );


  }


  return (


    <div className="profile-page">


      <div className="profile-header">


        <h1>

          My Profile

        </h1>


        <p>

          Manage your personal

          information

        </p>


      </div>


      <div className="profile-card">


        <div className="profile-avatar">


          {profile.name

            .charAt(0)

            .toUpperCase()

          }


        </div>


        <form

          onSubmit={

            handleSubmit

          }

        >


          <div className="form-group">


            <label>

              Full Name

            </label>


            <input

              type="text"

              name="name"

              value={

                formData.name

              }

              onChange={

                handleChange

              }

              disabled={

                !isEditing

              }

            />


          </div>


          <div className="form-group">


            <label>

              Username

            </label>


            <input

              type="text"

              name="username"

              value={

                formData.username

              }

              disabled

            />


          </div>


          <div className="form-group">


            <label>

              Phone Number

            </label>


            <input

              type="text"

              name="phone"

              value={

                formData.phone

              }

              onChange={

                handleChange

              }

              disabled={

                !isEditing

              }

            />


          </div>


          <div className="form-group">


            <label>

              Role

            </label>


            <input

              type="text"

              value={

                profile.role

              }

              disabled

            />


          </div>


          <div className="profile-actions">


            {!isEditing ? (


              <button

                type="button"

                onClick={

                  handleEdit

                }

              >

                Edit Profile

              </button>


            ) : (


              <>


                <button

                  type="submit"

                >

                  Save Changes

                </button>


                <button
                  type="button"
                  onClick={
                    handleCancel
                  }
                >
                  Cancel
                </button>
              </>
            )}
          </div>
          {message && (
            <p className="success-message">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;