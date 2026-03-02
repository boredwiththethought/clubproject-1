import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Calendar } from "../components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Star, Clock, CheckCircle } from "lucide-react";

const trainers = [
  {
    id: "1",
    name: "Алексей Петров",
    specialization: "Силовые тренировки",
    experience: "8 лет опыта",
    rating: 4.9,
    reviews: 127,
  },
  {
    id: "2",
    name: "Мария Иванова",
    specialization: "Йога и растяжка",
    experience: "5 лет опыта",
    rating: 4.8,
    reviews: 95,
  },
  {
    id: "3",
    name: "Дмитрий Козлов",
    specialization: "Функциональный тренинг",
    experience: "6 лет опыта",
    rating: 4.9,
    reviews: 112,
  },
  {
    id: "4",
    name: "Елена Смирнова",
    specialization: "Пилатес",
    experience: "7 лет опыта",
    rating: 5.0,
    reviews: 89,
  },
];

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "14:00", "15:00", "16:00", "17:00", "18:00",
  "19:00", "20:00", "21:00"
];

export function BookingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedTrainer, setSelectedTrainer] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");

  const handleContinue = () => {
    if (step === 1 && selectedType) {
      setStep(2);
    } else if (step === 2 && selectedTrainer) {
      setStep(3);
    } else if (step === 3 && selectedDate) {
      setStep(4);
    } else if (step === 4 && selectedTime) {
      navigate("/payment");
    }
  };

  const canContinue = 
    (step === 1 && selectedType) ||
    (step === 2 && selectedTrainer) ||
    (step === 3 && selectedDate) ||
    (step === 4 && selectedTime);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    s <= step
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {s < step ? <CheckCircle className="w-6 h-6" /> : s}
                </div>
                {s < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      s < step ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step >= 1 ? "text-blue-600 font-medium" : "text-gray-500"}>
              Тип занятия
            </span>
            <span className={step >= 2 ? "text-blue-600 font-medium" : "text-gray-500"}>
              Тренер
            </span>
            <span className={step >= 3 ? "text-blue-600 font-medium" : "text-gray-500"}>
              Дата
            </span>
            <span className={step >= 4 ? "text-blue-600 font-medium" : "text-gray-500"}>
              Время
            </span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && "Выберите тип занятия"}
              {step === 2 && "Выберите тренера"}
              {step === 3 && "Выберите дату"}
              {step === 4 && "Выберите время"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Step 1: Training Type */}
            {step === 1 && (
              <RadioGroup value={selectedType} onValueChange={setSelectedType}>
                <div className="space-y-4">
                  <div
                    className={`flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedType === "group"
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedType("group")}
                  >
                    <RadioGroupItem value="group" id="group" />
                    <Label htmlFor="group" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Групповая тренировка</div>
                      <div className="text-sm text-gray-600">
                        Занятие в группе до 15 человек
                      </div>
                      <div className="text-sm font-semibold text-blue-600 mt-1">
                        от 800 ₽
                      </div>
                    </Label>
                  </div>

                  <div
                    className={`flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedType === "personal"
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedType("personal")}
                  >
                    <RadioGroupItem value="personal" id="personal" />
                    <Label htmlFor="personal" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Персональная тренировка</div>
                      <div className="text-sm text-gray-600">
                        Индивидуальное занятие с тренером (60 минут)
                      </div>
                      <div className="text-sm font-semibold text-blue-600 mt-1">
                        от 2500 ₽
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}

            {/* Step 2: Trainer Selection */}
            {step === 2 && (
              <div className="space-y-4">
                {trainers.map((trainer) => (
                  <div
                    key={trainer.id}
                    className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedTrainer === trainer.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedTrainer(trainer.id)}
                  >
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-blue-600 text-white text-lg">
                        {trainer.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{trainer.name}</div>
                      <div className="text-sm text-gray-600 mb-1">
                        {trainer.specialization}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        {trainer.experience}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-semibold">{trainer.rating}</span>
                          <span className="text-sm text-gray-600">
                            ({trainer.reviews} отзывов)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Date Selection */}
            {step === 3 && (
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  className="rounded-md border"
                />
              </div>
            )}

            {/* Step 4: Time Selection */}
            {step === 4 && (
              <div>
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-sm text-gray-700">
                    <strong>Выбрано:</strong> {selectedDate?.toLocaleDateString("ru-RU")}
                  </div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {timeSlots.map((time) => {
                    const isAvailable = Math.random() > 0.3;
                    return (
                      <button
                        key={time}
                        onClick={() => isAvailable && setSelectedTime(time)}
                        disabled={!isAvailable}
                        className={`p-3 rounded-lg border-2 font-medium transition ${
                          selectedTime === time
                            ? "border-blue-600 bg-blue-600 text-white"
                            : isAvailable
                            ? "border-gray-200 hover:border-blue-600"
                            : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        <Clock className="w-4 h-4 mx-auto mb-1" />
                        {time}
                      </button>
                    );
                  })}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  * Серым отмечены занятые слоты
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                >
                  Назад
                </Button>
              )}
              <Button
                onClick={handleContinue}
                disabled={!canContinue}
                className="flex-1"
              >
                {step === 4 ? "Перейти к оплате" : "Продолжить"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
