// src/pages/campaigns/ReinstatePasswordPage.tsx

import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { useState } from "react";
// import EyeIcon from "@/assets/icons/eye.svg?react";
// import EyeOff from "@/assets/icons/eyeCrossed.svg?react";
import { Button } from "@/shared/ui/Button";
import { EmptyStateModal } from "@/shared/ui/EmptyStateModal";
// import classNames from "classnames";
// import { InfoBox } from "@/shared/ui/InfoBox";
// import { useNavigate } from "react-router-dom";
// import { PATHS } from "@/paths";

export const ReinstatePasswordPage = () => {
  const [email, setEmail] = useState("");
  const [successModal, setSuccessModal]= useState(false)
  // const [password, setPassword] = useState("");
  // const [showPassword, setShowPassword] = useState(false);

  // const [showInfo, setShowInfo] = useState(true);
  // const navigate = useNavigate();

  // const handleGoTo = () => {
  //   navigate(PATHS.REINSTATE_PASSWORD);
  // };

  const handleSubmit = () => {};
  // const isPasswordValid = checks.every((check) => check.isValid);
  const isEmailValid = true
  // const isPasswordMatch = password.length > 0 && password === password2;
  // const isPasswordMismatch = password2.length > 0 && !isPasswordMatch;

  if (successModal) return (<EmptyStateModal showButton={false} bgColor="bg-light-gray-1" showOnBack={false} title="Восстановить пароль" open={successModal} onOpenChange={setSuccessModal} emptyTitle="Письмо уже в пути" subtitle={<p> В письме ссылка, по которой можно задать новый<br/>пароль.</p>} />);
  return (
    <TabPageLayout title="Восстановить пароль">
      <div className="w-full mx-auto">
        <Card  title="Введите логин" titleGap="xs" titleFont="font-bodytext-m" paddingTop="l" paddingBottom="l" rounded="xs">
          <FormInput
            label="Логин"
            mode="email"
            placeholder="Example@mail.ru"
            externalError={!isEmailValid && email.length ? "Указанного логина не существует" : null}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-light-gray-5 font-caption-regular mt-1.5">Вам придёт письмо на указанную почту</p>
         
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
