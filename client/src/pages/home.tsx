import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Recommendation, RecommendationRequest } from "@shared/schema";
import { Sparkles, TrendingUp, Shield } from "lucide-react";

export default function Home() {
  const [industry, setIndustry] = useState("Healthcare");
  const [division, setDivision] = useState("");
  const [subgroup, setSubgroup] = useState("");
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  const generateMutation = useMutation({
    mutationFn: async (request: RecommendationRequest) => {
      const response = await apiRequest<{ ok: boolean; data: Recommendation }>(
        "POST",
        "/api/recommend",
        request
      );
      return response.data;
    },
    onSuccess: (data) => {
      setRecommendation(data);
    },
  });

  const handleGenerate = () => {
    generateMutation.mutate({ industry, division, subgroup });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-main">
            <span className="bg-gradient-to-r from-primary via-purple to-magenta bg-clip-text text-transparent">
              IMSG VIM
            </span>
            {" "}— AI Stack Recommender
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6" data-testid="text-description">
            Pick an industry. The assistant maps it to the{" "}
            <span className="font-semibold text-foreground">Venture Intelligence Model</span>{" "}
            (VIM) and recommends tools across{" "}
            <span className="italic">Venture Build</span>,{" "}
            <span className="italic">Venture Launch</span>, and{" "}
            <span className="italic">Cross-Cutting</span> layers.
          </p>

          {/* Brand Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2" data-testid="badges-container">
            <Badge variant="outline" className="border-primary/30 text-primary" data-testid="badge-imsg">
              IMSG
            </Badge>
            <Badge variant="outline" className="border-primary/30 text-primary" data-testid="badge-imsg-vim">
              IMSG VIM
            </Badge>
            <Badge variant="outline" className="border-magenta/30 text-magenta" data-testid="badge-tbpieb">
              TBPIEB
            </Badge>
            <Badge variant="outline" className="border-magenta/30 text-magenta" data-testid="badge-wbt">
              WBT with T&amp;T
            </Badge>
          </div>
        </div>

        {/* Selection Panel */}
        <Card className="mb-12" data-testid="card-selection-panel">
          <CardContent className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold" htmlFor="industry">
                  Industry
                </label>
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger id="industry" data-testid="select-industry">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Food">Food</SelectItem>
                    <SelectItem value="Construction">Construction</SelectItem>
                    <SelectItem value="Financial Services">Financial Services</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem>
                    <SelectItem value="Logistics">Logistics</SelectItem>
                    <SelectItem value="Public Sector">Public Sector</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold" htmlFor="division">
                  Division (optional)
                </label>
                <Select value={division || "none"} onValueChange={(val) => setDivision(val === "none" ? "" : val)}>
                  <SelectTrigger id="division" data-testid="select-division">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">—</SelectItem>
                    <SelectItem value="Clinical Ops">Clinical Ops</SelectItem>
                    <SelectItem value="Schools">Schools</SelectItem>
                    <SelectItem value="Quick-Service Restaurants">Quick-Service Restaurants</SelectItem>
                    <SelectItem value="Heavy Civil">Heavy Civil</SelectItem>
                    <SelectItem value="Payments">Payments</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold" htmlFor="subgroup">
                  Subgroup (optional)
                </label>
                <Select value={subgroup || "none"} onValueChange={(val) => setSubgroup(val === "none" ? "" : val)}>
                  <SelectTrigger id="subgroup" data-testid="select-subgroup">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">—</SelectItem>
                    <SelectItem value="Patient Intake">Patient Intake</SelectItem>
                    <SelectItem value="LMS">LMS</SelectItem>
                    <SelectItem value="Recipe & Costing">Recipe &amp; Costing</SelectItem>
                    <SelectItem value="Scheduling & Field">Scheduling &amp; Field</SelectItem>
                    <SelectItem value="KYC/AML">KYC/AML</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleGenerate}
                  disabled={generateMutation.isPending}
                  className="bg-gradient-to-r from-primary to-purple hover:from-primary/90 hover:to-purple/90"
                  size="lg"
                  data-testid="button-generate"
                >
                  {generateMutation.isPending ? "Thinking..." : "Generate AI Recommendation"}
                </Button>
                {generateMutation.isError && (
                  <span className="text-sm text-destructive" data-testid="status-error">
                    Error generating recommendation
                  </span>
                )}
              </div>
              
              {/* Gradient shimmer loading state */}
              {generateMutation.isPending && (
                <div className="space-y-2" data-testid="loading-shimmer">
                  <div className="h-3 rounded-full bg-gradient-to-r from-primary via-purple via-magenta to-mint bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite]" />
                  <span className="text-sm text-muted-foreground block">
                    Analyzing industry patterns with AI...
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {recommendation && (
          <div className="space-y-8" data-testid="results-container">
            {/* Classification Visualization */}
            <Card>
              <CardContent className="p-6">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-primary via-purple via-magenta to-mint shadow-sm mb-3"
                  data-testid="viz-gradient-bar"
                />
                <p className="text-sm text-muted-foreground" data-testid="text-classification">
                  {recommendation.industry} • {recommendation.classification.system} •{" "}
                  {recommendation.classification.path.join(" › ")}
                </p>
              </CardContent>
            </Card>

            {/* VIM Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Venture Build */}
              <Card className="hover-elevate" data-testid="card-venture-build">
                <CardHeader className="border-b border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <div>
                      <Badge
                        variant="outline"
                        className="mb-2 border-primary/30 bg-gradient-to-r from-primary to-purple bg-clip-text text-transparent font-bold"
                      >
                        Venture Build
                      </Badge>
                      <h3 className="text-xl font-bold">Engineering / Prototyping</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {recommendation.vim_map.venture_build.items.map((item, idx) => (
                    <div key={idx} className="space-y-2" data-testid={`item-venture-build-${idx}`}>
                      <p className="font-bold text-foreground">• {item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.why}</p>
                      {item.tools && item.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.tools.slice(0, 6).map((tool, toolIdx) => (
                            <Badge
                              key={toolIdx}
                              variant="secondary"
                              className="text-xs"
                              data-testid={`tool-venture-build-${idx}-${toolIdx}`}
                            >
                              {tool.name} — {tool.category}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Venture Launch */}
              <Card className="hover-elevate" data-testid="card-venture-launch">
                <CardHeader className="border-b border-magenta/20 bg-gradient-to-r from-magenta/5 to-transparent">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-magenta" />
                    <div>
                      <Badge
                        variant="outline"
                        className="mb-2 border-magenta/30 bg-gradient-to-r from-magenta to-purple bg-clip-text text-transparent font-bold"
                      >
                        Venture Launch
                      </Badge>
                      <h3 className="text-xl font-bold">Product Management</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {recommendation.vim_map.venture_launch.items.map((item, idx) => (
                    <div key={idx} className="space-y-2" data-testid={`item-venture-launch-${idx}`}>
                      <p className="font-bold text-foreground">• {item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.why}</p>
                      {item.tools && item.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.tools.slice(0, 6).map((tool, toolIdx) => (
                            <Badge
                              key={toolIdx}
                              variant="secondary"
                              className="text-xs"
                              data-testid={`tool-venture-launch-${idx}-${toolIdx}`}
                            >
                              {tool.name} — {tool.category}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Cross-Cutting */}
              <Card className="hover-elevate" data-testid="card-cross-cutting">
                <CardHeader className="border-b border-purple/20 bg-gradient-to-r from-purple/5 to-transparent">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple" />
                    <div>
                      <Badge
                        variant="outline"
                        className="mb-2 border-purple/30 bg-gradient-to-r from-purple to-indigo bg-clip-text text-transparent font-bold"
                      >
                        Cross-Cutting
                      </Badge>
                      <h3 className="text-xl font-bold">Governance / Security / IP</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {recommendation.vim_map.cross_cutting.items.map((item, idx) => (
                    <div key={idx} className="space-y-2" data-testid={`item-cross-cutting-${idx}`}>
                      <p className="font-bold text-foreground">• {item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.why}</p>
                      {item.tools && item.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {item.tools.slice(0, 6).map((tool, toolIdx) => (
                            <Badge
                              key={toolIdx}
                              variant="secondary"
                              className="text-xs"
                              data-testid={`tool-cross-cutting-${idx}-${toolIdx}`}
                            >
                              {tool.name} — {tool.category}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Stakeholders */}
            <Card data-testid="card-stakeholders">
              <CardHeader>
                <h3 className="text-2xl font-bold">Stakeholders</h3>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {["entrepreneurs", "investors", "validators", "partners"].map((key) => {
                    const stakeholders =
                      recommendation.stakeholders[key as keyof typeof recommendation.stakeholders];
                    if (!stakeholders || stakeholders.length === 0) return null;

                    return (
                      <div key={key} className="space-y-3" data-testid={`stakeholder-${key}`}>
                        <h4 className="font-bold text-lg capitalize">{key}</h4>
                        <div className="space-y-2">
                          {stakeholders.map((stakeholder, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="block w-fit text-xs"
                              data-testid={`stakeholder-${key}-${idx}`}
                            >
                              {stakeholder.role} — {stakeholder.needs}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Start */}
            <div data-testid="section-quick-start">
              <h3 className="text-2xl font-bold mb-4">Quick Start</h3>
              <Card>
                <CardContent className="p-6">
                  <ol className="space-y-3 list-decimal list-inside">
                    {recommendation.quick_start.map((step, idx) => (
                      <li key={idx} className="text-foreground" data-testid={`quick-start-${idx}`}>
                        {step}
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            IMSG • IMSG VIM • TBPIEB • WBT with T&amp;T • Theme: teal/magenta/indigo/mint
          </p>
        </div>
      </div>
    </div>
  );
}
