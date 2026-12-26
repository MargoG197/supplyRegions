// src/pages/campaigns/LoginPage.tsx

import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { useMemo, useState } from "react";
import EyeIcon from "@/assets/icons/eye.svg?react";
import EyeOff from "@/assets/icons/eyeCrossed.svg?react";
import { Button } from "@/shared/ui/Button";
import classNames from "classnames";
import { InfoBox } from "@/shared/ui/InfoBox";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/paths";
import { useAuthStore } from "@/app/stores/authStore";
import { parseApiError } from "@/shared/api/http";
import { EMAIL_RE } from "@/shared/types/constants";

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleGoTo = () => navigate(PATHS.REINSTATE_PASSWORD);

  const handleSubmit = async () => {
    setError(null);
    try {
      await login({ email, password });
      navigate(PATHS.CURATOR.MAIN, { replace: true });
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 429) setError('Слишком много попыток. Попробуйте позже.');
      else if (err.status === 401) setError('Неверный email или пароль');
      else if (err.status === 403) setError('Учётная запись заблокирована');
      else setError(err.message || 'Не удалось войти');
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
  const isEmailValid = EMAIL_RE.test(email.trim());

  const canSubmit = isPasswordValid && isEmailValid && !isLoading;
  const showInfo = !!error;
 

  return (
    <TabPageLayout title="Войдите в профиль" showOnBack={false}>
      <div className="w-full mx-auto">
        <Card paddingTop="l" paddingBottom="l">
          {showInfo && (
            <InfoBox className="mb-5 tracking-wider" onClose={() => setError(null)} variant="error">
              Не удалось войти в приложение.<br/> Проверьте интернет соединение и повторите.
            </InfoBox>
          )}

          <p className="font-bodytext-m mb-4">
            Введите свои данные для входа в профиль
          </p>
          <FormInput
            label="Логин"
            mode="email"
            placeholder="Example@mail.ru"
            externalError={!isEmailValid && email.length ? "Указанного логина не существует" : null}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="mt-4">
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
          /></div>
          
           <p role="button"  onClick={handleGoTo} className="text-light-brand-green cursor-pointer font-caption-regular mt-5.5 w-fill text-center">
              Забыли пароль?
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
              className={classNames(
                showInfo && "border-2 border-light-error-red",
              )}
            >
              Войти
            </Button>{" "}
          </div>
        </Card>
      </div>
    </TabPageLayout>
  );
};
