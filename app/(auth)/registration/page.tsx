"use client";

import { useState, FC, SubmitEventHandler } from "react";
import { useRouter } from "next/navigation";

//

import { Container, Row, Col } from "react-bootstrap";

//

import MyButton from "../../components/UI/MyButton/MyButton";
import MyInput from "../../components/UI/MyInput/MyInput";

//

import styles from "../page.module.css";

//

import { fieldAuthArrType } from "@/app/types/authType";

const RegistrationPage: FC = () => {
  const router = useRouter();

  const [registration, setRegistration] = useState<Record<string, string>>({
    fio: "",
    email: "",
    telegramId: "",
    password: "",
  });

  const registrationArr = [
    {
      id: 1,
      name: "fio",
      title: "ФИО",
      type: "text",
      placeholder: "Иванов Иван Иванович",
      value: registration.fio || "",
      onChange: (e) => {
        const fio = e.target.value;
        setRegistration((prev) => ({ ...prev, fio }));
      },
      required: true,
      minLength: 2,
    },
    {
      id: 2,
      name: "email",
      title: "Электронная почта",
      type: "email",
      placeholder: "name@ufanet.ru",
      value: registration.email || "",
      onChange: (e) => {
        const email = e.target.value;
        setRegistration((prev) => ({ ...prev, email }));
      },
      required: true,
      minLength: 5,
    },
    {
      id: 3,
      name: "telegramId",
      title: "Телеграм ID",
      type: "text",
      placeholder: "Ваш телеграм ID состоит из цифр (0000000)",
      value: registration.telegramId || "",
      onChange: (e) => {
        const telegramId = e.target.value;
        setRegistration((prev) => ({ ...prev, telegramId }));
      },
      required: true,
      minLength: 3,
    },
    {
      id: 4,
      name: "password",
      title: "Пароль",
      type: "password",
      placeholder: "Не менее 8 символов",
      value: registration.password || "",
      onChange: (e) => {
        const password = e.target.value;
        setRegistration((prev) => ({ ...prev, password }));
      },
      required: true,
      minLength: 8,
    },
    {
      id: 6,
      name: "confirmation",
      title: "Повторите пароль",
      type: "password",
      placeholder: "Введите пароль ещё раз",
      value: registration.confirmation || "",
      onChange: (e) => {
        const confirmation = e.target.value;
        setRegistration((prev) => ({ ...prev, confirmation }));
      },
      required: true,
      minLength: 8,
    },
  ] satisfies fieldAuthArrType[];

  // handler

  async function registrationHandler(
    registrationData: Record<string, any>,
  ): Promise<SubmitEventHandler> {
    try {
      const response = await fetch("/api/registration", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });

      if (!response.ok) {
        throw new Error(
          `Error Api rewgistration ${response.status} - ${response.statusText}`,
        );
      }

      const data = await response.json();
      console.log(data);
      return data;
    } catch (error: unknown) {
      console.error(`${error instanceof Error ? error.message : error}`);
      throw error;
    }
  }

  //

  return (
    <Container fluid as="main" className={`${styles.container}  px-0`}>
      <Row
        className="g-0 justify-content-center"
        as="form"
        onSubmit={(e) => {
          e.preventDefault();
          registrationHandler(registration);
        }}
      >
        <Col xs={12} className={`${styles.form}  d-flex flex-column`}>
          <header className={styles.intro}>
            <p className={`${styles.eyebrow} mb-0 fw-semibold`}>
              СЕРВИС ЗАЯВОК
            </p>
            <h1 className={`${styles.title} mb-0 fw-semibold`}>
              Создать аккаунт
            </h1>
            <p className={`${styles.description} mb-0`}>
              Зарегистрируйтесь, чтобы создавать заявки
              <br className="d-none d-sm-inline" /> и управлять своими задачами.
            </p>
          </header>

          <Row className={`${styles.fields} g-2`}>
            {registrationArr &&
              registrationArr.map(
                (item: fieldAuthArrType, index: number): React.ReactNode => {
                  if (item.name === "telegramId") {
                    return (
                      <Col md={12} key={index}>
                        <MyInput
                          title={item.title}
                          name={item.name}
                          type={item.type}
                          placeholder={item.placeholder}
                          value={item.value}
                          onChange={item.onChange}
                          required={true}
                          minLength={0}
                        />

                        <div>
                          Ваш телеграм id можно посмотреть подписавшить на бота{" "}
                          <a href="https://t.me/getMyId">getMyId</a>
                        </div>
                      </Col>
                    );
                  }

                  return (
                    <Col key={index}>
                      <MyInput
                        title={item.title}
                        name={item.name}
                        type={item.type}
                        placeholder={item.placeholder}
                        value={item.value}
                        onChange={item.onChange}
                        required={true}
                        minLength={0}
                      />
                    </Col>
                  );
                },
              )}
          </Row>

          <Row className={`${styles.actions} g-0`}>
            <Col xs className={`${styles.action} `}>
              <MyButton title="Зарегистрироваться" type="submit" />
            </Col>
            <Col xs className={styles.action}>
              <MyButton
                title="Назад"
                type="button"
                onClick={() => {
                  router.push("/");
                }}
              />
            </Col>
          </Row>

          <p className={`mb-0`}>
            Нажимая «Зарегистрироваться», вы{" "}
            <a target={"_blank"} href={"/docs/БИС Политика 2025.pdf"}>
              соглашаетесь
            </a>
            <br className="d-none d-sm-inline" />с условиями обработки{" "}
            <a target={"_blank"} href={"/docs/БИС Политика 2025.pdf"}>
              персональных данных
            </a>
            .
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default RegistrationPage;
