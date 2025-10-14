"use client";
import Loading from "@/components/Loading";
import SectionTitle from "@/components/SectionTitle";
import { Student } from "@/Types";
import {
  IconCancel,
  IconCloudUpload,
  IconEdit,
  IconPlus,
  IconRestore,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react";
import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function MangeStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    phone: "",
    profileImage: "",
    enrollmentNumber: "",
    year: "",
    department: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/students");
      if (!response.ok) throw new Error("Failed to fetch Students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const UploadImage = (folderName: string, imageName: string, path: string) => {
    if (!newStudent.name) {
      toast.error("Name is required for images");
      return;
    }
    if (image) {
      if (image.size > 5 * 1024 * 1024) {
        toast.error("File size exceeds 5MB");
        return;
      }
      const imageResponse = axios.postForm("/api/helper/upload-img", {
        file: image,
        name: imageName,
        folderName: folderName,
      });
      console.log(imageResponse);
      toast.promise(imageResponse, {
        loading: "Uploading Image...",
        success: (data: AxiosResponse) => {
          setNewStudent({
            ...newStudent,
            [path]: data.data.path,
          });
          return "Image Uploaded Successfully";
        },
        error: (err: unknown) => `This just happened: ${err}`,
      });
    }
  };

  const filteredStudents = students.filter((student) => {
    const term = searchTerm.toLowerCase();
    return (
      student.name.toLowerCase().includes(term) ||
      student.year.toLowerCase().includes(term) ||
      student.department.toLowerCase().includes(term) ||
      student.enrollmentNumber.includes(term)
    );
  });

  const handleAddStudent = async () => {
    if (
      !newStudent.name ||
      !newStudent.email ||
      !newStudent.phone ||
      !newStudent.year ||
      !newStudent.department ||
      !newStudent.enrollmentNumber ||
      !newStudent.profileImage
    ) {
      toast.error(
        `Please fill all the required fields. Remaining fields: ${
          !newStudent.name ? " Name," : ""
        }${!newStudent.email ? " Email," : ""}${
          !newStudent.phone ? " Phone," : ""
        }${!newStudent.year ? " Year," : ""}${
          !newStudent.department ? " Department," : ""
        }${!newStudent.enrollmentNumber ? " Enrollment Number," : ""}${
          !newStudent.profileImage ? " Profile Image" : ""
        }`
      );
      return;
    }
    try {
      const res = axios.post("/api/students/add-student", { newStudent });
      toast.promise(res, {
        loading: "Adding Student...",
        success: () => {
          (
            document.getElementById("add-student-modal") as HTMLDialogElement
          ).close();
          fetchStudents();
          return "Student Added Successfully";
        },
        error: "Failed to add student",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to add student");
    }
  };

  const deleteStudent = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
      const res = axios.delete(`/api/students/delete?id=${id}`);
      toast.promise(res, {
        loading: "Deleting Student...",
        success: () => {
          fetchStudents();
          return "Student Deleted Successfully";
        },
        error: "Failed to delete student",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete student");
    }
  };
  if (loading) return <Loading />;

  return (
    <>
      <SectionTitle title="Manage Students" />
      <div className="flex flex-row gap-6 max-w-7xl mx-auto mb-6">
        <label
          htmlFor=""
          className="input input-primary input-bordered w-full mb-4"
        >
          <IconSearch size={16} />
          <input
            className="grow"
            type="text"
            name="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, course, department or enrollment number"
          />
        </label>
        <button
          className="btn btn-primary"
          onClick={() =>
            (
              document.getElementById("add-student-modal") as HTMLDialogElement
            ).showModal()
          }
        >
          + Add Student
        </button>
      </div>

      <div className="overflow-x-auto max-w-7xl mx-auto bg-base-300 p-4 rounded-lg">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Enrollment Number</th>
              <th>Department</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-lg">
                  No students found
                </td>
              </tr>
            ) : (
              filteredStudents.map((student, index) => (
                <tr key={student._id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={student.profileImage} alt={student.name} />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{student.name}</div>
                        <div className="text-sm opacity-50">{student.year}</div>
                      </div>
                    </div>
                  </td>
                  <td>{student.enrollmentNumber}</td>
                  <td>{student.department}</td>
                  <td>{student.phone}</td>
                  <td className="space-x-3">
                    <button className="btn btn-secondary">
                      <IconEdit size={16} className="mr-2" />
                      Edit
                    </button>
                    <button
                      className="btn btn-error"
                      onClick={() => deleteStudent(student._id!)}
                    >
                      <IconTrash size={16} className="mr-2" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <dialog
        id="add-student-modal"
        className="modal bg-base-100/70 backdrop-blur-lg opacity-100"
      >
        <Toaster />
        <div className="modal-box w-11/12 max-w-5xl bg-base-100 backdrop-blur-lg Orbitron">
          <h3 className="font-bold text-2xl text-primary text-center py-2">
            Add New Student
          </h3>
          <div className="px-10 py-5 mx-auto bg-base-200 rounded-lg">
            <h1 className="border-b text-lg font-bold mb-4">Student Details</h1>
            <div className="grid grid-cols-2 gap-4 my-4">
              {/* Student Name */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Name <span className="text-error">*</span>{" "}
                </legend>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Enter the Student name"
                  value={newStudent.name}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      name: e.target.value,
                    })
                  }
                />
              </fieldset>
              {/* Student Email */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Email <span className="text-error">*</span>{" "}
                </legend>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Enter the Student email"
                  value={newStudent.email}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      email: e.target.value.toLowerCase().trim() || "",
                    })
                  }
                />
              </fieldset>
              {/* Student Phone */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Phone <span className="text-error">*</span>{" "}
                </legend>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Enter the Student phone"
                  value={newStudent.phone}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      phone: e.target.value,
                    })
                  }
                />
              </fieldset>
              {/* Student Enrollment */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Enrollment <span className="text-error">*</span>{" "}
                </legend>
                <input
                  type="tel"
                  className="input input-bordered w-full"
                  placeholder="Enter the Student enrollment number"
                  value={newStudent.enrollmentNumber}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      enrollmentNumber:
                        e.target.value.length <= 12
                          ? e.target.value
                          : newStudent.enrollmentNumber,
                    })
                  }
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Department <span className="text-error">*</span>{" "}
                </legend>
                <select
                  name="department"
                  className="select select-bordered w-full"
                  value={newStudent.department}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, department: e.target.value })
                  }
                >
                  <option defaultChecked value="">
                    Select Department
                  </option>
                  {[
                    "Computer Engineering",
                    "Electronics and Telecommunication Engineering",
                    "Information Technology",
                    "Electrical Engineering",
                    "Civil Engineering",
                    "Mechanical Engineering",
                  ].map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Student Year <span className="text-error">*</span>{" "}
                </legend>
                <select
                  name="year"
                  className="select select-bordered w-full"
                  value={newStudent.year}
                  onChange={(e) =>
                    setNewStudent({
                      ...newStudent,
                      year: e.target.value,
                    })
                  }
                >
                  <option defaultChecked value="">
                    Select Year
                  </option>
                  {["1st Year", "2nd Year", "3rd Year", "4th Year"].map(
                    (year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    )
                  )}
                </select>
              </fieldset>
            </div>

            {/* Event Image */}
            <fieldset className="fieldset mt-2">
              <legend className="fieldset-legend">
                Student Image <span className="text-error">*</span>{" "}
              </legend>
              <div className="join">
                <input
                  type="file"
                  disabled={newStudent.name ? false : true}
                  className="file-input file-input-bordered w-full join-item"
                  accept="image/jpg, image/jpeg, image/png"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setImage(file);
                    }
                  }}
                />
                <button
                  className="btn btn-primary join-item"
                  onClick={() =>
                    UploadImage("Students", newStudent.name, "profileImage")
                  }
                >
                  <IconCloudUpload size={20} className="mr-2" />
                  Upload
                </button>
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-4 my-4"></div>
          </div>
          <div className="flex mt-6 justify-center gap-4">
            <button
              className="btn btn-error btn-outline mx-auto"
              onClick={() => window.location.reload()}
            >
              <IconRestore size={16} className="mr-2" />
              Reset
            </button>
            <button
              className="btn btn-primary mx-auto"
              onClick={handleAddStudent}
            >
              <IconPlus size={16} className="mr-2" />
              Submit
            </button>
            <button
              className="btn btn-secondary mx-auto"
              onClick={() => {
                (
                  document.getElementById(
                    "add-Student-modal"
                  ) as HTMLDialogElement
                ).close();
              }}
            >
              <IconCancel size={16} className="mr-2" />
              Cancel
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
