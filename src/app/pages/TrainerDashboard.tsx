import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Calendar, Clock, Users, TrendingUp } from "lucide-react";

const todaySchedule = [
  {
    id: 1,
    time: "08:00",
    client: "Иван Иванов",
    type: "Персональная тренировка",
    status: "confirmed",
  },
  {
    id: 2,
    time: "10:00",
    client: "Мария Петрова",
    type: "Персональная тренировка",
    status: "confirmed",
  },
  {
    id: 3,
    time: "12:00",
    type: "Обеденный перерыв",
    status: "break",
  },
  {
    id: 4,
    time: "14:00",
    client: "Групповая тренировка",
    type: "Функциональный тренинг",
    status: "confirmed",
    participants: 8,
  },
  {
    id: 5,
    time: "16:00",
    client: "Дмитрий Козлов",
    type: "Персональная тренировка",
    status: "confirmed",
  },
  {
    id: 6,
    time: "18:00",
    type: "Свободно",
    status: "available",
  },
  {
    id: 7,
    time: "20:00",
    client: "Анна Смирнова",
    type: "Персональная тренировка",
    status: "pending",
  },
];

const weekSchedule = [
  { day: "Понедельник", sessions: 6, clients: 12 },
  { day: "Вторник", sessions: 5, clients: 10 },
  { day: "Среда", sessions: 7, clients: 14 },
  { day: "Четверг", sessions: 6, clients: 11 },
  { day: "Пятница", sessions: 5, clients: 9 },
  { day: "Суббота", sessions: 4, clients: 8 },
];

export function TrainerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-blue-600 text-white text-xl">
                АП
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">Алексей Петров</h1>
              <p className="text-gray-600">Силовые тренировки • 8 лет опыта</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Сегодня тренировок</p>
                  <p className="text-3xl font-bold mt-1">5</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Клиентов на неделе</p>
                  <p className="text-3xl font-bold mt-1">64</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Активных клиентов</p>
                  <p className="text-3xl font-bold mt-1">42</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Рейтинг</p>
                  <p className="text-3xl font-bold mt-1">4.9</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Расписание</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="today">
                  <TabsList className="mb-6">
                    <TabsTrigger value="today">Сегодня</TabsTrigger>
                    <TabsTrigger value="week">Неделя</TabsTrigger>
                  </TabsList>

                  <TabsContent value="today" className="space-y-3">
                    {todaySchedule.map((slot) => (
                      <div
                        key={slot.id}
                        className={`p-4 rounded-lg border-2 ${
                          slot.status === "confirmed"
                            ? "border-blue-200 bg-blue-50"
                            : slot.status === "pending"
                            ? "border-yellow-200 bg-yellow-50"
                            : slot.status === "break"
                            ? "border-gray-200 bg-gray-50"
                            : "border-gray-200 bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-gray-700 font-semibold min-w-[60px]">
                              <Clock className="w-4 h-4" />
                              {slot.time}
                            </div>
                            <div>
                              {slot.client && (
                                <div className="font-semibold mb-1">{slot.client}</div>
                              )}
                              <div className="text-sm text-gray-600">{slot.type}</div>
                              {slot.participants && (
                                <div className="text-sm text-gray-600 mt-1">
                                  Записано: {slot.participants} чел.
                                </div>
                              )}
                            </div>
                          </div>
                          <div>
                            {slot.status === "confirmed" && (
                              <Badge className="bg-blue-600">Подтверждена</Badge>
                            )}
                            {slot.status === "pending" && (
                              <Badge className="bg-yellow-600">Ожидает</Badge>
                            )}
                            {slot.status === "available" && (
                              <Badge variant="outline">Свободно</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="week" className="space-y-4">
                    {weekSchedule.map((day, index) => (
                      <Card key={index}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-semibold mb-1">{day.day}</div>
                              <div className="text-sm text-gray-600">
                                {day.sessions} тренировок • {day.clients} клиентов
                              </div>
                            </div>
                            <Badge variant="outline">{day.sessions} занятий</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Clients */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Активные клиенты</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Иван Иванов", sessions: 28, lastVisit: "Сегодня" },
                  { name: "Мария Петрова", sessions: 15, lastVisit: "Вчера" },
                  { name: "Дмитрий Козлов", sessions: 12, lastVisit: "2 дня назад" },
                  { name: "Анна Смирнова", sessions: 8, lastVisit: "3 дня назад" },
                ].map((client, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-blue-600 text-white text-sm">
                        {client.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm">{client.name}</div>
                      <div className="text-xs text-gray-600">
                        {client.sessions} тренировок
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">{client.lastVisit}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
