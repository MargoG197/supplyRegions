// src/pages/campaigns/RegistrationPage.tsx
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { useMemo, useState } from "react";
import EyeIcon from "@/assets/icons/eye.svg?react";
import EyeOff from "@/assets/icons/eyeCrossed.svg?react";
import { Button } from "@/shared/ui/Button";
import CheckIcon from "@/assets/icons/check.svg?react";
import CrossIcon from "@/assets/icons/cross.svg?react";
import { InfoBox } from "@/shared/ui/InfoBox";
import classNames from "classnames";
import { EmptyStateModal } from "@/shared/ui/EmptyStateModal";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authService } from "@/services/authService";
import { PATHS } from "@/paths";
import { parseApiError } from "@/shared/api/http";

export const RegistrationPage = ({
  mode = "invite",
}: {
  mode?: "invite" | "reset";
}) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password2, setPassword2] = useState("");
  const [showPassword2, setShowPassword2] = useState(false);
  const [success, setSuccess] = useState(false);
  const [expiredLink, setExpiredLink] = useState(false);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") ?? "";
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!isPasswordValid || !isPasswordMatch) return;
    if (!token) {
      setExpiredLink(true);
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      if (mode === "invite") {
        await authService.inviteAccept({ token, new_password: password });
      } else {
        await authService.passwordResetConfirm({
          token,
          new_password: password,
        });
      }
      setSuccess(true);
      setTimeout(() => navigate(PATHS.LOGIN, { replace: true }), 2000);
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 410) {
        setExpiredLink(true);
      } else if (err.status === 429) {
        setError("Слишком много попыток. Попробуйте позже.");
      } else {
        setError(
          err.message ||
            "Не удалось сохранить изменения. Проверьте интернет соединение и повторите.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const checks = useMemo(
    () => [
      {
        id: "length",
        label: "Не менее 8 символов",
        isValid: password.length >= 8,
      },
      {
        id: "latin",
        label: "Только латинские буквы",
        isValid:
          /^[A-Za-z0-9!@#$%^&*()_+=[\]{};':"\\|,.<>/?-]*$/.test(password) &&
          password.length > 0,
      },
      {
        id: "upper",
        label: "Хотя бы одна прописная буква",
        isValid: /[A-Z]/.test(password),
      },
      {
        id: "lower",
        label: "Хотя бы одна строчная буква",
        isValid: /[a-z]/.test(password),
      },
      {
        id: "special",
        label: "Спецсимволы ! @ # $ % ^ & *",
        isValid: /[!@#$%^&*]/.test(password),
      },
      {
        id: "digit",
        label: "Хотя бы одна цифра",
        isValid: /\d/.test(password),
      },
    ],
    [password],
  );

  const isPasswordValid = checks.every((check) => check.isValid);
  const isPasswordMatch = password.length > 0 && password === password2;
  const isPasswordMismatch = password2.length > 0 && !isPasswordMatch;

  const isInvite = mode === "invite";
  const pageTitle = isInvite ? "Регистрация" : "Сброс пароля";
  const expiredText = isInvite ? (
    <p>
      Срок действия ссылки истёк. Обратитесь к <br /> сотруднику Фонда - он
      отправит новое
      <br />
      приглашение.
    </p>
  ) : (
    "Срок действия ссылки истёк. Запросите восстановление пароля заново."
  );

  if (success)
    return (
      <EmptyStateModal
        showMainButton={false}
        bgColor="bg-light-gray-1"
        showOnBack={false}
        title={pageTitle}
        open={success}
        onOpenChange={setSuccess}
        emptyTitle="Пароль успешно задан!"
        subtitle={
          <p>
            Сейчас вы будете перенаправлены на вход в<br /> приложение
          </p>
        }
      />
    );
  if (expiredLink)
    return (
      <EmptyStateModal
        showMainButton={false}
        bgColor="bg-light-gray-1"
        showOnBack={false}
        title="Регистрация"
        open={expiredLink}
        onOpenChange={setExpiredLink}
        emptyTitle="Ссылка недействительна"
        subtitle={expiredText}
      />
    );

  return (
    <TabPageLayout title="Регистрация" showOnBack={false}>
      <div className="w-full mx-auto">
        <Card paddingTop="l" paddingBottom="l">
          {error && (
            <InfoBox
              className="mb-5 tracking-wider"
              onClose={() => setError(null)}
              variant="error"
            >
              {error}
            </InfoBox>
          )}
          <p className="font-bodytext-m mb-4">Введите и подтвердите пароль</p>
          <FormInput
            label="Пароль"
            mode={showPassword ? "text" : "password"}
            placeholder="Пароль"
            externalError={!isPasswordValid && password.length ? "empty" : null}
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
                      "cursor-pointer",
                      !isPasswordValid && password.length
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                ) : (
                  <EyeOff
                    className={classNames(
                      "cursor-pointer",
                      !isPasswordValid && password.length
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                )}
              </button>
            }
          />
          <ul className="flex flex-col gap-1.5 mt-1.25 pb-4 ml-0.75">
            {checks.map((check) => (
              <li key={check.id} className="flex items-center gap-1">
                <span
                  className={classNames(
                    "font-caption-regular",
                    check.isValid
                      ? "text-light-brand-green"
                      : "text-light-gray-5",
                  )}
                >
                  {check.isValid ? (
                    <CheckIcon className="text-light-brand-green" />
                  ) : (
                    <CrossIcon className="text-light-gray-5 mr-1" />
                  )}
                </span>
                <span
                  className={classNames(
                    "font-caption-regular",
                    check.isValid
                      ? "text-light-brand-green"
                      : "text-light-gray-5 dark:text-light-gray-4",
                  )}
                >
                  {check.label}
                </span>
              </li>
            ))}
          </ul>
          <FormInput
            label="Повторите пароль"
            mode={showPassword2 ? "text" : "password"}
            placeholder="Пароль"
            externalError={isPasswordMismatch ? "Пароли не совпадают" : null}
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword2((prev) => !prev)}
                className="absolute right-3 text-light-gray-4 hover:text-light-gray-black dark:hover:text-light-gray-1 transition-colors"
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                {showPassword2 ? (
                  <EyeIcon
                    className={classNames(
                      "cursor-pointer",
                      isPasswordMismatch
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                ) : (
                  <EyeOff
                    className={classNames(
                      "cursor-pointer",
                      isPasswordMismatch
                        ? "text-light-error-red"
                        : "text-light-gray-5",
                    )}
                  />
                )}
              </button>
            }
          />
          {isPasswordMatch && (
            <p className="text-light-brand-green font-caption-regular mt-1.5">
              Пароли совпадают
            </p>
          )}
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
              disabled={
                !isPasswordValid || !isPasswordMatch || isSubmitting || !token
              }
              onClick={handleSubmit}
              variant="btn-B-GreenDefault-lg"
              className={classNames(error && "border-2 border-light-error-red")}
            >
              Зарегистрироваться
            </Button>{" "}
          </div>
        </Card>
      </div>
    </TabPageLayout>
  );
};
