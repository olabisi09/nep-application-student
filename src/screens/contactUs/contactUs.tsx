import { Form, Formik } from "formik";
import { Button, Card, Input, Select } from "../../custom";
import styles from "./styles.module.scss";
import { useQueries } from "@tanstack/react-query";
import api from "../../utils/api";

const ContactUs = () => {


  const [titleQuery] = useQueries({
    queries: [
      {
        queryKey: ["get-title"],
        queryFn: async () =>
          (await api.get('/Utilities/Utilities/GetAllTitle'))
            ?.data as TitleResponse,
      },
     
    ],
  });
  const TitleOptions =
  titleQuery?.data?.data &&
  titleQuery?.data?.data?.length > 0 ?(
  titleQuery?.data?.data ?.map((item: Title, index: number) => (
    
    <option value={item?.id} key={index}>
      {item?.titleName}
    </option>
  ))
  ):(
  <option disabled>
  {titleQuery?.isLoading ? "loading" : "error"}
</option>
);



  return (
    <div>
      <section className={styles.banner}>
        <h1>Contact Us</h1>
      </section>

      <section className={styles.contactForm}>
        <p>
          Please complete the form below with details of your request. We’ll get
          back to you by email, so make sure you <br /> include the right email
          address.
        </p>

        <div>
          <div>
            <Card>
              <h3>Contact Form</h3>

              <div className={styles.formContent}>
                <div>
                  <Formik initialValues={{}} onSubmit={() => {}}>
                    {(props) => {
                      return (
                        <Form>
                          <div className={styles.formStyle}>
                            <Select name="title" label="Title" placeholder="Title" options={TitleOptions}/>
                            <Input
                              name="firstName"
                              label="First Name:"
                              placeholder="First Name"
                            />
                            <Input
                              name="lastName"
                              label="Last Name:"
                              placeholder="Last Name"
                            />
                            <Input
                              type="email"
                              name="email"
                              label="Email:"
                              placeholder="Email"
                            />
                            <Input
                              type="phone"
                              name="phone"
                              label="Phone:"
                              placeholder="Phone Number"
                            />
                            <Input
                              type="textarea"
                              name="message"
                              label="Message"
                              placeholder="Comment/Enquiry Details"
                            />
                          </div>

                          <div>
                            <div>
                              <Button text="Submit" />
                            </div>
                          </div>
                        </Form>
                      );
                    }}
                  </Formik>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
