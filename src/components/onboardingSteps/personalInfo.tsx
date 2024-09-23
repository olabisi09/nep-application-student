import { Input, Select } from "../../custom";
import { ReactComponent as Upload } from "../../assets/upload.svg";
import styles from "./styles.module.scss";
import { Form, Formik, FormikValues } from "formik";
import OnboardingButtonGroup from "./onboardingButtonGroup";
import React, { FC, useRef, useState } from "react";
import { useMutation, useQueries } from "@tanstack/react-query";
import {
  createUpdatePersonalInfo,
  getAllDisability,
  getAllGender,
  getAllMaritalStatus,
  getAllReligion,
  getCountries,
  getLgaByStateId,
  getPersonalInfoByApplicantId,
  getStateByCountryId,
} from "../../utils/request";
import { useAtomValue, useSetAtom } from "jotai";
import { pageIndexAtom, userAtom } from "../../utils/store";
import { App, Spin } from "antd";
import { formatDate } from "../../utils/formatDate";
import { object } from "yup";
import { validator } from "../../utils/validator";

interface ComponentProps {
  onNextClick: () => void;
  isEdit?: boolean;
}

interface PersonalInfoInit {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  maritalStatus: string;
  religion: string;
  phoneNumber: string;
  dob: string;
  stateOfOrigin: string;
  email: string;
  address: string;
  country: string;
  city: string;
  zipCode: string;
  disability: string;
  description: string;
  lga: string;
}

const PersonalInfo: FC<ComponentProps> = ({ isEdit, onNextClick }) => {
  const [countryId, setCountryId] = useState(0);
  const [stateId, setStateId] = useState(0);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const user = useAtomValue(userAtom);
  const pageIndex = useSetAtom(pageIndexAtom);

  const { notification } = App.useApp();

  const queries = useQueries({
    queries: [
      { queryKey: ["get-countries"], queryFn: getCountries },
      {
        queryKey: ["get-state-id"],
        queryFn: () => getStateByCountryId(countryId),
        enabled: !!countryId,
      },
      { queryKey: ["get-marital-status"], queryFn: getAllMaritalStatus },

      { queryKey: ["get-disability"], queryFn: getAllDisability },
      { queryKey: ["get-religion"], queryFn: getAllReligion },
      {
        queryKey: ["get-lga-id"],
        queryFn: () => getLgaByStateId(stateId),
        enabled: !!stateId,
      },
      {
        queryKey: ["get-personal-info-id"],
        queryFn: () => getPersonalInfoByApplicantId(user?.applicantId),
      },
      { queryKey: ["get-all-gender"], queryFn: getAllGender },
    ],
  });

  const countriesQuery = queries[0];
  const stateQuery = queries[1];
  const maritalStatusQuery = queries[2];
  const disabilityQuery = queries[3];
  const religionQuery = queries[4];
  const LGAQuery = queries[5];
  const personalInfoQuery = queries[6];
  const genderQuery = queries[7];

  const {
    data: personalInfo,
    isLoading: isPersonalInfoLoading,
    isError: isPersonalInfoError,
    error: personalInfoError,
  } = personalInfoQuery;

  const countryData = countriesQuery?.data?.data ?? [];
  const stateData = stateQuery?.data?.data ?? [];
  const maritalStatusData = maritalStatusQuery?.data?.data ?? [];
  const disabilityData = disabilityQuery?.data?.data ?? [];
  const religionData = religionQuery?.data?.data ?? [];
  const LGAData = LGAQuery?.data?.data ?? [];
  const personalInfoData = personalInfo?.data ?? ({} as PersonalInfo);
  const genderData = genderQuery?.data?.data ?? [];

  const isLgaLoading = LGAQuery?.isLoading;

  const createUpdatePersonalInfoMutation = useMutation({
    mutationFn: createUpdatePersonalInfo,
  });

  const handlePersonalInfo = async (values: FormikValues) => {
    const formData = new FormData();

    formData.append("Id", "0");
    formData.append("ApplicantId", user?.applicantId);
    formData.append("FName", values.firstName);
    formData.append("MNane", values.middleName);
    formData.append("LName", values.lastName);
    formData.append("GenderId", values.gender);
    formData.append("MaritalStatusId", values.maritalStatus);
    formData.append("ReligionId", values.religion);
    formData.append("PhoneNo", values.phoneNumber);
    formData.append("DateOfBirth", values.dob);
    formData.append("CountryId", values.country);
    formData.append("LGAId", values.lga);
    formData.append("StateOfOriginId", values.stateOfOrigin);
    formData.append("Address", values.address);
    formData.append("Email", values.email);
    formData.append("ZipCode", values.zipCode);
    formData.append("DisabilityId", values.disability);
    formData.append("DescribeDisability", values.description);
    if (uploadedImage) {
      formData.append("Image", uploadedImage);
    }

    try {
      await createUpdatePersonalInfoMutation?.mutateAsync(formData, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          if (user.programType?.toLowerCase()?.includes("msc")) {
            pageIndex("3");
          } else {
            pageIndex("2");
          }

          onNextClick();
        },
      });
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error?.response?.data?.message,
      });
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedImage(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const countryOptions = countryData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.countryName}
    </option>
  ));

  const stateOptions = stateData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.stateName}
    </option>
  ));

  const LGAOptions = LGAData?.map((item) => {
    if (isLgaLoading) {
      return <option value="">{<Spin size="small" />}</option>;
    } else {
      return (
        <option key={item?.id} value={item?.id}>
          {item?.lgaName}
        </option>
      );
    }
  });

  const maritalStatusOptions = maritalStatusData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.statusName}
    </option>
  ));

  const disabilityOptions = disabilityData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.name}
    </option>
  ));

  const religionOptions = religionData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.name}
    </option>
  ));

  const genderOptions = genderData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.genderName}
    </option>
  ));

  const validationSchema = object().shape({
    firstName: validator.firstName,
    middleName: validator.middleName,
    lastName: validator.lastName,
    gender: validator.gender,
    maritalStatus: validator.maritalStatus,
    religion: validator.religion,
    phoneNumber: validator.phoneNumber,
    dob: validator.startDate,
    stateOfOrigin: validator.stateOfOrigin,
    email: validator.email,
    address: validator.address,
    country: validator.country,
    city: validator.city,
    zipCode: validator.zipCode,
    disability: validator.disability,
  });

  if (isPersonalInfoLoading) {
    return (
      <div className={styles.loader}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      <section className={styles.section}>
        <h2>Personal Information</h2>
        <p>All fields marked with a (*) are required.</p>
      </section>

      <hr />

      <div className={styles.section}>
        <section className={styles.upload}>
          <div>
            <p>Upload your passport photograph</p>
            <h5>
              <b>Requirements:</b>
            </h5>

            <ul>
              <li>Picture must be clear</li>
              <li>Max photo size 240kb</li>
              <li>Must not be older than 6 months</li>
            </ul>
          </div>

          <div className={styles.uploadCta} onClick={triggerFileUpload}>
            {uploadedImage ? (
              <img
                src={URL.createObjectURL(uploadedImage)}
                alt="Uploaded"
                width="100"
                height="100"
              />
            ) : personalInfoData?.imageUrl ? (
              <img
                src={personalInfoData?.imageUrl}
                alt="Uploaded"
                width="100"
                height="100"
              />
            ) : (
              <Upload />
            )}

            <div>
              <input
                type="file"
                accept="image/*"
                hidden
                ref={fileInputRef}
                onChange={handleImageUpload}
              />
              {!uploadedImage && <button>Upload Passport</button>}
            </div>
          </div>
        </section>
        <br />

        <Formik<PersonalInfoInit>
          initialValues={{
            firstName: personalInfoData?.fName ?? "",
            middleName: personalInfoData?.mNane ?? "",
            lastName: personalInfoData?.lName ?? "",
            gender: personalInfoData?.genderId?.toString() ?? "",
            maritalStatus: personalInfoData?.maritalStatusId?.toString() ?? "",
            religion: personalInfoData?.religionId?.toString() ?? "",
            phoneNumber: personalInfoData?.phoneNo ?? "",
            dob: formatDate(personalInfoData?.dateOfBirth) ?? "",
            stateOfOrigin: personalInfoData?.stateOfOriginId?.toString() ?? "",
            email: personalInfoData?.email ?? "",
            address: personalInfoData?.address ?? "",
            country: personalInfoData?.countryId?.toString() ?? "",
            city: "",
            zipCode: personalInfoData?.zipCode?.toString() ?? "",
            disability: personalInfoData?.disabilityId?.toString() ?? "",
            description: personalInfoData?.describeDisability ?? "",
            lga: personalInfoData?.lgaId?.toString() ?? "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            handlePersonalInfo(values);
          }}
        >
          {({ handleChange, setFieldValue, values }) => {
            console.log(values);

            setCountryId(Number(values?.country));
            setStateId(Number(values?.stateOfOrigin));
            return (
              <Form>
                <section className={styles.grid}>
                  <Input
                    type="text"
                    name="firstName"
                    label="First Name"
                    placeholder="First name"
                  />
                  <Input
                    type="text"
                    name="middleName"
                    label="Middle Name"
                    placeholder="Middle name"
                  />
                  <Input
                    type="text"
                    name="lastName"
                    label="Last Name"
                    placeholder="Last name"
                  />
                  <Select
                    name="gender"
                    label="Gender"
                    placeholder="Gender"
                    options={genderOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("gender", e.target.value);
                    }}
                  />
                  <Select
                    name="maritalStatus"
                    label="Marital Status"
                    placeholder="Marital Status"
                    options={maritalStatusOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("maritalStatus", e.target.value);
                    }}
                  />
                  <Select
                    name="religion"
                    label="Religion"
                    placeholder="Religion"
                    options={religionOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("religion", e.target.value);
                    }}
                  />

                  <Input
                    type="date"
                    name="dob"
                    label="Date of Birth"
                    placeholder="Date of Birth"
                  />
                  <Select
                    name="country"
                    label="Country"
                    placeholder="Enter country"
                    options={countryOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setCountryId(parseInt(e.target.value));
                      setFieldValue("country", e.target.value);
                    }}
                  />
                  <Select
                    name="stateOfOrigin"
                    label="State Of Origin"
                    placeholder="State Of Origin"
                    options={stateOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("stateOfOrigin", e.target.value);
                      setStateId(parseInt(e.target.value));
                    }}
                  />

                  <Select
                    name="lga"
                    label="LGA"
                    placeholder="LGA"
                    options={LGAOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("lga", e.target.value);
                    }}
                  />
                </section>

                <div className={styles.noGrid}>
                  <Input name="email" label="Email" placeholder="Enter email" />
                  <Input
                    type="textarea"
                    name="address"
                    label="Address"
                    placeholder="Enter address"
                  />
                </div>

                <section className={styles.grid}>
                  <Input
                    name="phoneNumber"
                    label="Phone Number"
                    placeholder="Phone Number"
                  />
                  <Input name="city" label="City" placeholder="City" />
                  <Input
                    name="zipCode"
                    label="Zip Code"
                    placeholder="Enter zip code"
                  />
                  <Select
                    name="disability"
                    label="Disability"
                    placeholder="Enter disability"
                    options={disabilityOptions}
                    onChange={(e) => {
                      handleChange(e);
                      setFieldValue("disability", e.target.value);
                      setStateId(parseInt(e.target.value));
                    }}
                  />
                </section>

                <div className={styles.noGrid}>
                  <Input
                    type="textarea"
                    name="description"
                    label="Describe in details"
                    placeholder="Type here..."
                  />
                </div>

                <OnboardingButtonGroup
                  isLoading={createUpdatePersonalInfoMutation.isPending}
                  onClick={() => {}}
                  isPrevButton={false}
                  isEdit={isEdit}
                />
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default PersonalInfo;
