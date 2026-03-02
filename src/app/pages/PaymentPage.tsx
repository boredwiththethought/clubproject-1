import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { CreditCard, Lock, CheckCircle } from "lucide-react";

export function PaymentPage() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaid(true);
      setTimeout(() => {
        navigate("/client");
      }, 2000);
    }, 2000);
  };

  if (isPaid) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-12 pb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Оплата прошла успешно!</h2>
            <p className="text-gray-600 mb-6">
              Ваша тренировка забронирована. Информация отправлена на вашу почту.
            </p>
            <p className="text-sm text-gray-500">
              Перенаправление в личный кабинет...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Детали заказа</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600">Тип занятия</div>
                  <div className="font-semibold">Персональная тренировка</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-gray-600">Тренер</div>
                  <div className="font-semibold">Алексей Петров</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-gray-600">Дата и время</div>
                  <div className="font-semibold">28 февраля 2026, 10:00</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-gray-600">Длительность</div>
                  <div className="font-semibold">60 минут</div>
                </div>
                <Separator />
                <div className="pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Стоимость</span>
                    <span>2500 ₽</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Итого</span>
                    <span>2500 ₽</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Оплата банковской картой
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handlePayment();
                  }}
                  className="space-y-6"
                >
                  <div>
                    <Label htmlFor="cardNumber">Номер карты</Label>
                    <Input
                      id="cardNumber"
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Срок действия</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        type="password"
                        placeholder="***"
                        maxLength={3}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cardHolder">Имя владельца карты</Label>
                    <Input
                      id="cardHolder"
                      placeholder="IVAN IVANOV"
                      required
                      className="mt-1"
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="email">Email для чека</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@mail.com"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Телефон</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+7 (999) 123-45-67"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-3">
                      <Lock className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div className="text-sm">
                        <div className="font-semibold text-blue-900 mb-1">
                          Безопасная оплата
                        </div>
                        <div className="text-blue-800">
                          Ваши данные защищены по стандарту PCI DSS. Мы не храним данные вашей карты.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/booking")}
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      Назад
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Обработка..." : "Оплатить 2500 ₽"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
