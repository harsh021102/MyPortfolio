import { cn } from '../../utils/cn';
import { projectCategories } from '../../data/projects';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectActiveFilter, setActiveFilter } from '../../redux/slices/projectSlice';

const ProjectFilters = () => {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector(selectActiveFilter);

  return (
    <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
      {projectCategories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => dispatch(setActiveFilter(category.id))}
          aria-pressed={activeFilter === category.id}
          className={cn(
            'rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent',
            activeFilter === category.id
              ? 'bg-primary text-white'
              : 'bg-card/60 text-text-secondary hover:text-text-primary border border-border/60'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default ProjectFilters;
