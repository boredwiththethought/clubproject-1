import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Calendar, Clock, User, CreditCard, Plus, X } from "lucide-react";

const upcomingSessions = [
  {
    id: 1,
    type: "Персональная тренировка",
    trainer: "Алексей Петров",
    date: "28 февраля 2026",
    time: "10:00",
    status: "confirmed",
  },
  {
    id: 2,
    type: "Групповая тренировка",
    trainer: "Мария Иванова",
    date: "1 марта 2026",
    time: "18:00",
    status: "confirmed",
  },
  {
    id: 3,
    type: "Персональная тренировка",
    trainer: "Дмитрий Козлов",
    date: "5 марта 2026",
    time: "16:00",
    status: "confirmed",
  },
];

const pastSessions = [
  {
    id: 4,
    type: "Персональная тренировка",
    trainer: "Алексей Петров",
    date: "20 февраля 2026",
    time: "10:00",
    status: "completed",
  },
  {
    id: 5,
    type: "Групповая тренировка",
    trainer: "Елена Смирнова",
    date: "18 февраля 2026",
    time: "19:00",
    status: "completed",
  },
];

export function ClientDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-blue-600 text-white text-xl">
                  ИИ
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Иван Иванов</h1>
                <p className="text-gray-600">ivanov@mail.com</p>
              </div>
            </div>
            <Button asChild>
              <Link to="/booking">
                <Plus className="w-4 h-4 mr-2" />
                Новая запись
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Предстоящих тренировок</p>
                  <p className="text-3xl font-bold mt-1">3</p>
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
                  <p className="text-sm text-gray-600">Всего тренировок</p>
                  <p className="text-3xl font-bold mt-1">28</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Баланс абонемента</p>
                  <p className="text-3xl font-bold mt-1">12</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Мои тренировки</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="upcoming">
              <TabsList className="mb-6">
                <TabsTrigger value="upcoming">Предстоящие</TabsTrigger>
                <TabsTrigger value="past">Прошедшие</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {upcomingSessions.map((session) => (
                  <Card key={session.id}>
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-blue-600 text-white">
                              {session.trainer.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold mb-1">{session.type}</div>
                            <div className="text-sm text-gray-600 mb-2">
                              Тренер: {session.trainer}
                            </div>
                            <div className="flex flex-wrap gap-3 text-sm">
                              <div className="flex items-center gap-1 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                {session.date}
                              </div>
                              <div className="flex items-center gap-1 text-gray-600">
                                <Clock className="w-4 h-4" />
                                {session.time}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Подтверждена
                          </Badge>
                          <Button variant="outline" size="sm">
                            <X className="w-4 h-4 mr-1" />
                            Отменить
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="past" className="space-y-4">
                {pastSessions.map((session) => (
                  <Card key={session.id}>
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-gray-400 text-white">
                              {session.trainer.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold mb-1">{session.type}</div>
                            <div className="text-sm text-gray-600 mb-2">
                              Тренер: {session.trainer}
                            </div>
                            <div className="flex flex-wrap gap-3 text-sm">
                              <div className="flex items-center gap-1 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                {session.date}
                              </div>
                              <div className="flex items-center gap-1 text-gray-600">
                                <Clock className="w-4 h-4" />
                                {session.time}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <Badge className="bg-gray-100 text-gray-800">
                            Завершена
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
