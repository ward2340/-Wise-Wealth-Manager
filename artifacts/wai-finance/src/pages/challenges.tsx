import { useListChallenges, useJoinChallenge } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Star, Medal, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListChallengesQueryKey } from "@workspace/api-client-react";

export default function Challenges() {
  const queryClient = useQueryClient();
  const { data: challenges, isLoading } = useListChallenges();
  const joinMutation = useJoinChallenge();

  const handleJoin = (id: number) => {
    joinMutation.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListChallengesQueryKey() });
        }
      }
    );
  };

  const activeChallenges = challenges?.filter(c => c.status === "active") || [];
  const availableChallenges = challenges?.filter(c => c.status === "available") || [];
  const completedChallenges = challenges?.filter(c => c.status === "completed") || [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">التحديات والمكافآت</h2>
          <p className="text-muted-foreground mt-1">حول عاداتك المالية إلى لعبة ممتعة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-xl shadow-primary/10 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-primary-foreground/80 font-bold mb-1">النقاط الكلية</p>
              <h3 className="text-4xl font-black">2,450</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Star className="w-8 h-8 text-yellow-300 fill-yellow-300" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-secondary/10 bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-secondary-foreground/80 font-bold mb-1">المستوى الحالي</p>
              <h3 className="text-4xl font-black">مستثمر ذكي</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-accent/50 bg-card">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-muted-foreground font-bold mb-1">تحديات منجزة</p>
              <h3 className="text-4xl font-black">{completedChallenges.length}</h3>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center">
              <Medal className="w-8 h-8 text-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-black flex items-center gap-2">
          <Zap className="text-yellow-500 w-6 h-6 fill-yellow-500" />
          تحدياتك النشطة
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {isLoading ? (
            Array(2).fill(0).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)
          ) : activeChallenges.length > 0 ? (
            activeChallenges.map(challenge => (
              <Card key={challenge.id} className="border-none shadow-xl shadow-primary/5 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="font-bold text-xl">{challenge.title}</CardTitle>
                      <CardDescription className="font-medium mt-1">{challenge.description}</CardDescription>
                    </div>
                    <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 shrink-0">
                      <Star className="w-3 h-3 fill-yellow-700" />
                      +{challenge.points}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-muted-foreground">التقدم</span>
                      <span>{Math.round((challenge.progress / challenge.target) * 100)}%</span>
                    </div>
                    <Progress value={(challenge.progress / challenge.target) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground text-left mt-2">
                      متبقي {Math.max(0, new Date(challenge.endDate).getDate() - new Date().getDate())} أيام
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="md:col-span-2 border-dashed border-2 bg-transparent shadow-none">
              <CardContent className="flex flex-col items-center justify-center h-48 text-center text-muted-foreground">
                <Trophy className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-bold text-lg">لا يوجد تحديات نشطة</p>
                <p className="text-sm">انضم لتحدي جديد للبدء في كسب النقاط!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <div className="space-y-6 pt-8 border-t border-border">
        <h3 className="text-2xl font-black">تحديات متاحة</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availableChallenges.map(challenge => (
            <Card key={challenge.id} className="border-none shadow-md hover:shadow-xl transition-all duration-300 group">
              <CardHeader>
                <CardTitle className="font-bold text-lg">{challenge.title}</CardTitle>
                <CardDescription className="text-sm">{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-6 bg-accent/50 p-3 rounded-xl">
                  <span className="text-sm font-bold text-muted-foreground">المكافأة</span>
                  <span className="font-black text-primary flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary" />
                    {challenge.points} نقطة
                  </span>
                </div>
                <Button 
                  className="w-full rounded-xl font-bold group-hover:bg-secondary group-hover:text-white transition-colors" 
                  onClick={() => handleJoin(challenge.id)}
                  disabled={joinMutation.isPending}
                >
                  {joinMutation.isPending ? "جاري الانضمام..." : "انضم للتحدي"}
                  <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-[-4px] transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}