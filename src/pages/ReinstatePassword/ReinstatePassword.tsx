// src/pages/campaigns/ReinstatePasswordPage.tsx
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { useEffect, useState } from "react";
import { Button } from "@/shared/ui/Button";
import { EmptyStateModal } from "@/shared/ui/EmptyStateModal";

export const ReinstatePasswordPage = () => {
  const [email, setEmail] = useState("Example@mail.ru");
  const [successModal, setSuccessModal] = useState(true);
  // const [password, setPassword] = useState("");
  // const [showPassword, setShowPassword] = useState(false);

  // const [showInfo, setShowInfo] = useState(true);
  // const navigate = useNavigate();

  // const handleGoTo = () => {
  //   navigate(PATHS.REINSTATE_PASSWORD);
  // };

  const handleSubmit = () => {};
  // const isPasswordValid = checks.every((check) => check.isValid);
  const isEmailValid = true;
  // const isPasswordMatch = password.length > 0 && password === password2;
  // const isPasswordMismatch = password2.length > 0 && !isPasswordMatch;
  const [timeLeft, setTimeLeft] = useState(60);

  // Логика таймера теперь здесь, где ей и место
  useEffect(() => {
    if (!successModal || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [successModal, timeLeft]);

  const handleResend = () => {
    // Твоя логика отправки письма
    setTimeLeft(60); // Перезапуск таймера
  };

  const formatTime = (s: number) => `0:${s < 10 ? "0" : ""}${s}`;

  if (successModal && email)
    return (
      <EmptyStateModal
        showMainButton={false}
        showBottomButton={true}
        buttonInfo={
          <p
            role="button"
            className="w-full text-center font-bodytext-m text-light-gray-4 mt-3.5 cursor-pointer"
            onClick={() => setSuccessModal(false)}
          >
            Вернуться ко входу в профиль
          </p>
        }
        buttonAction={handleResend}
        buttonDisabled={timeLeft > 0}
        buttonText={
          timeLeft > 0
            ? `Повторная отправка через ${formatTime(timeLeft)}`
            : "Письмо не пришло?"
        }
        bgColor="bg-light-gray-1"
        showOnBack={false}
        title="Восстановить пароль"
        open={successModal}
        onOpenChange={setSuccessModal}
        emptyTitle="Письмо уже в пути"
        subtitle={
          <p>
            Отправили письмо со ссылкой на {email}
            <br />
            для создания нового пароля.
          </p>
        }
      />
    );
  return (
    <TabPageLayout title="Восстановить пароль">
      <div className="w-full mx-auto">
        <Card
          title="Введите логин"
          titleGap="xs"
          titleFont="font-bodytext-m"
          paddingTop="l"
          paddingBottom="l"
          rounded="xs"
        >
          <FormInput
            label="Логин"
            mode="email"
            placeholder="Example@mail.ru"
            externalError={
              !isEmailValid && email.length
                ? "Указанного логина не существует"
                : null
            }
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-light-gray-5 font-caption-regular mt-1.5">
            Вам придёт письмо на указанную почту
          </p>
        </Card>
        <Card
          rounded="none"
          borderTop={true}
          paddingTop="s"
          className="h-fit absolute bottom-0"
          paddingBottom="l"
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
              Восстановить
            </Button>{" "}
          </div>
        </Card>
      </div>
    </TabPageLayout>
  );
};
