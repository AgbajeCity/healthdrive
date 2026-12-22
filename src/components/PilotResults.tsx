import { Card, CardContent } from "@/components/ui/card";
import { PILOT_COMPARISON, PILOT_LABEL, PILOT_RESULTS, PILOT_SOURCE, STUDY_DOI, STUDY_URL } from "@/data/pilot";

/** The pilot figures with their label and source. Used on every page that shows them, so they never differ. */
const PilotResults = () => (
  <div data-testid="pilot-results">
    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{PILOT_LABEL}</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {PILOT_RESULTS.map((item) => (
        <Card key={item.label} className="bg-card/90 border-border/50">
          <CardContent className="p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">{item.stat}</div>
            <div className="text-sm text-muted-foreground">{item.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
    <p className="text-foreground mt-8 max-w-3xl">{PILOT_COMPARISON}</p>
    <p className="text-sm text-muted-foreground mt-3 max-w-3xl">
      {PILOT_SOURCE}{" "}
      <a href={STUDY_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline">
        DOI {STUDY_DOI}
      </a>
    </p>
  </div>
);

export default PilotResults;
