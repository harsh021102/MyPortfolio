import Section from '../Layout/Section';
import Button from '../UI/Button';
import { GithubIcon } from '../UI/BrandIcons';
import { githubUsername } from '../../data/github';
import { useAppSelector } from '../../redux/hooks';
import { selectThemeMode } from '../../redux/slices/themeSlice';

/**
 * Renders GitHub stats/contribution-graph via the public github-readme-stats
 * image service, keyed off `data/github.js`. No API token required.
 */
const GitHubStats = () => {
  const mode = useAppSelector(selectThemeMode);
  const statsTheme = mode === 'dark' ? 'dark' : 'default';

  return (
    <Section
      id="github"
      eyebrow="Open Source"
      title="GitHub Activity"
      description="A snapshot of my public contributions and repositories."
    >
      <div className="space-y-6">
        <img
          src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
          alt={`${githubUsername}'s GitHub statistics`}
          loading="lazy"
          className="w-full max-w-xl"
        />
        <img
          src={`https://ghchart.rshah.org/${mode === 'dark' ? '2563EB' : '2563EB'}/${githubUsername}`}
          alt={`${githubUsername}'s GitHub contribution graph`}
          loading="lazy"
          className="w-full rounded-xl border border-border/60"
        />
        <Button href={`https://github.com/${githubUsername}`} icon={GithubIcon}>
          View GitHub Profile
        </Button>
      </div>
    </Section>
  );
};

export default GitHubStats;
