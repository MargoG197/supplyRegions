import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { Button } from "@/shared/ui/Button";
import { EmptyStateModal } from "@/shared/ui/EmptyStateModal";
import { parseApiError } from "@/shared/api/http";
import { PATHS } from "@/paths";
import { authService } from "@/services/authService";
import { EMAIL_RE } from "@/shared/types/constants";


export const ReinstatePasswordPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [successModal, setSuccessModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  const isEmailValid = EMAIL_RE.test(email.trim());
  const canSubmit = isEmailValid && !isSubmitting;

  useEffect(() => {
    if (!successModal || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [successModal, timeLeft]);

  const sendRequest = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await authService.passwordResetRequest({ email: email.trim() });
      setSuccessModal(true);
      setTimeLeft(60);
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 429)
        setError("Слишком много попыток. Попробуйте позже.");
      else setError(err.message || "Не удалось отправить письмо");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    if (canSubmit) sendRequest();
  };

  const handleResend = () => {
    if (timeLeft > 0 || isSubmitting) return;
    sendRequest();
  };

  const formatTime = (s: number) => `0:${s < 10 ? "0" : ""}${s}`;

  if (successModal) {
    return (
      <EmptyStateModal
        showMainButton={false}
        showBottomButton={true}
        buttonInfo={
          <p
            role="button"
            className="w-full text-center font-bodytext-m text-light-gray-4 mt-3.5 cursor-pointer"
            onClick={() => navigate(PATHS.LOGIN)}
          >
            Вернуться ко входу в профиль
          </p>
        }
        buttonAction={handleResend}
        buttonDisabled={timeLeft > 0 || isSubmitting}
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
            Отправили письмо со ссылкой на {email.trim()}
            <br />
            для создания нового пароля.
          </p>
        }
      />
    );
  }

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
              !isEmailValid && email.length ? "Введите корректный email" : error
            }
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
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
              disabled={!canSubmit}
              onClick={handleSubmit}
              variant="btn-B-GreenDefault-lg"
            >
              {isSubmitting ? "Отправка..." : "Восстановить"}
            </Button>{" "}
          </div>
        </Card>
      </div>
    </TabPageLayout>
  );
};
