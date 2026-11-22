// src/pages/campaigns/ReinstatePasswordPage.tsx

import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { useState } from "react";
// import EyeIcon from "@/assets/icons/eye.svg?react";
// import EyeOff from "@/assets/icons/eyeCrossed.svg?react";
import { Button } from "@/shared/ui/Button";
// import classNames from "classnames";
// import { InfoBox } from "@/shared/ui/InfoBox";
// import { useNavigate } from "react-router-dom";
// import { PATHS } from "@/paths";

export const ReinstatePasswordPage = () => {
  const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [showPassword, setShowPassword] = useState(false);

  // const [showInfo, setShowInfo] = useState(true);
  // const navigate = useNavigate();

  // const handleGoTo = () => {
  //   navigate(PATHS.REINSTATE_PASSWORD);
  // };

  // setTimeout( handleGoToMain, 5000)
  const handleSubmit = () => {};

  // const checks = useMemo(
  //   () => [
  //     {
  //       id: "length",
  //       label: "Не менее 8 символов",
  //       isValid: password.length >= 8,
  //     },
  //     {
  //       id: "latin",
  //       label: "Только латинские буквы",
  //       isValid:
  //         /^[A-Za-z0-9!@#$%^&*()_+=[\]{};':"\\|,.<>/?-]*$/.test(password) &&
  //         password.length > 0,
  //     },
  //     {
  //       id: "upper",
  //       label: "Хотя бы одна прописная буква",
  //       isValid: /[A-Z]/.test(password),
  //     },
  //     {
  //       id: "lower",
  //       label: "Хотя бы одна строчная буква",
  //       isValid: /[a-z]/.test(password),
  //     },
  //     {
  //       id: "special",
  //       label: "Спецсимволы ! @ # $ % ^ & *",
  //       isValid: /[!@#$%^&*]/.test(password),
  //     },
  //     {
  //       id: "digit",
  //       label: "Хотя бы одна цифра",
  //       isValid: /\d/.test(password),
  //     },
  //   ],
  //   [password],
  // );

  // const isPasswordValid = checks.every((check) => check.isValid);
  const isEmailValid = true
  // const isPasswordMatch = password.length > 0 && password === password2;
  // const isPasswordMismatch = password2.length > 0 && !isPasswordMatch;

  return (
    <TabPageLayout title="Восстановить пароль">
      <div className="w-full mx-auto">
        <Card  title="Введите логин" titleGap="none" titleFont="font-bodytext-m">
          {/* {showInfo && (
            <InfoBox className="mb-5 tracking-wider" onClose={() => setShowInfo(false)} variant="error">
              Не удалось войти в приложение.<br/> Проверьте интернет соединение и повторите.
            </InfoBox>
          )} */}

          {/* <p className="font-bodytext-m mb-4">
            Введите логин
          </p> */}
          <FormInput
            label="Логин"
            mode="email"
            placeholder="Example@mail.ru"
            externalError={!isEmailValid && email.length ? "Указанного логина не существует" : null}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-light-gray-5 font-caption-regular mt-2">Вам придёт письмо на указанную почту</p>
          {/* <div className="mt-4">
            <FormInput
            label="Пароль"
            mode={showPassword ? "text" : "password"}
            placeholder="Пароль"
            externalError={!isPasswordValid && password.length ? "Неверный пароль" : null}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 text-light-gray-4 hover:text-light-gray-black dark:hover:text-light-gray-1 transition-colors"
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                {showPassword ? (
                  <EyeIcon
                    className={classNames(
                      !isPasswordValid && password.length
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                ) : (
                  <EyeOff
                    className={classNames(
                      !isPasswordValid && password.length
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                )}
              </button>
            }
          /></div> */}
          

        </Card>
        <Card
          rounded="none"
          borderTop={true}
          paddingTop="s"
          className="h-fit absolute bottom-0"
          paddingBottom="none"
        >
          <div className="w-full flex flex-col justify-center">
            <Button
              // disabled={!isPasswordValid || !isEmailValid}
              onClick={handleSubmit}
              variant="btn-B-GreenDefault-lg"
              // className={classNames(
              //   showInfo && "border-2 border-light-error-red",
              // )}
            >
              Войти
            </Button>{" "}
          </div>
        </Card>
      </div>
    </TabPageLayout>
  );
};
