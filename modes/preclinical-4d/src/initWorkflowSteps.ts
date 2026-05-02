import getWorkflowSettings from './getWorkflowSettings';

export default function initWorkflowSteps({ servicesManager, appConfig }: withAppTypes): void {
  const { workflowStepsService } = servicesManager.services;
  const workflowSettings = getWorkflowSettings({ servicesManager, appConfig });

  workflowStepsService.addWorkflowSteps(workflowSettings.steps);
  workflowStepsService.setActiveWorkflowStep(workflowSettings.steps[0].id);
}
