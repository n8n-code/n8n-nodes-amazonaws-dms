import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Add Tags To Resource",
					"value": "Add Tags To Resource",
					"action": "Add Tags To Resource",
					"description": "Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html\"> <code>Tag</code> </a> data type description.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource"
						}
					}
				},
				{
					"name": "Apply Pending Maintenance Action",
					"value": "Apply Pending Maintenance Action",
					"action": "Apply Pending Maintenance Action",
					"description": "Applies a pending maintenance action to a resource (for example, to a replication instance).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction"
						}
					}
				},
				{
					"name": "Batch Start Recommendations",
					"value": "Batch Start Recommendations",
					"action": "Batch Start Recommendations",
					"description": "<p>Starts the analysis of up to 20 source databases to recommend target engines for each source database. This is a batch version of <a href=\"https://docs.aws.amazon.com/dms/latest/APIReference/API_StartRecommendations.html\">StartRecommendations</a>.</p> <p>The result of analysis of each source database is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations"
						}
					}
				},
				{
					"name": "Cancel Replication Task Assessment Run",
					"value": "Cancel Replication Task Assessment Run",
					"action": "Cancel Replication Task Assessment Run",
					"description": "<p>Cancels a single premigration assessment run.</p> <p>This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun"
						}
					}
				},
				{
					"name": "Create Endpoint",
					"value": "Create Endpoint",
					"action": "Create Endpoint",
					"description": "<p>Creates an endpoint using the provided settings.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>CreateEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint"
						}
					}
				},
				{
					"name": "Create Event Subscription",
					"value": "Create Event Subscription",
					"action": "Create Event Subscription",
					"description": "<p> Creates an DMS event notification subscription. </p> <p>You can specify the type of source (<code>SourceType</code>) you want to be notified of, provide a list of DMS source IDs (<code>SourceIds</code>) that triggers the events, and provide a list of event categories (<code>EventCategories</code>) for events you want to be notified of. If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType = replication-instance</code> and <code>SourceIdentifier = my-replinstance</code>, you will be notified of all the replication instance events for the specified source. If you specify a <code>SourceType</code> but don't specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your DMS sources. If you don't specify either <code>SourceType</code> nor <code>SourceIdentifier</code>, you will be notified of events generated from all DMS sources belonging to your customer account.</p> <p>For more information about DMS events, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html\">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription"
						}
					}
				},
				{
					"name": "Create Fleet Advisor Collector",
					"value": "Create Fleet Advisor Collector",
					"action": "Create Fleet Advisor Collector",
					"description": "Creates a Fleet Advisor collector using the specified parameters.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector"
						}
					}
				},
				{
					"name": "Create Replication Instance",
					"value": "Create Replication Instance",
					"action": "Create Replication Instance",
					"description": "<p>Creates the replication instance using the specified parameters.</p> <p>DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.APIRole\">Creating the IAM Roles to Use With the CLI and DMS API</a>. For information on the required permissions, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.IAMPermissions\">IAM Permissions Needed to Use DMS</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance"
						}
					}
				},
				{
					"name": "Create Replication Subnet Group",
					"value": "Create Replication Subnet Group",
					"action": "Create Replication Subnet Group",
					"description": "<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup"
						}
					}
				},
				{
					"name": "Create Replication Task",
					"value": "Create Replication Task",
					"action": "Create Replication Task",
					"description": "Creates a replication task using the specified parameters.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask"
						}
					}
				},
				{
					"name": "Delete Certificate",
					"value": "Delete Certificate",
					"action": "Delete Certificate",
					"description": "Deletes the specified certificate. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate"
						}
					}
				},
				{
					"name": "Delete Connection",
					"value": "Delete Connection",
					"action": "Delete Connection",
					"description": "Deletes the connection between a replication instance and an endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection"
						}
					}
				},
				{
					"name": "Delete Endpoint",
					"value": "Delete Endpoint",
					"action": "Delete Endpoint",
					"description": "<p>Deletes the specified endpoint.</p> <note> <p>All tasks associated with the endpoint must be deleted before you can delete the endpoint.</p> </note> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint"
						}
					}
				},
				{
					"name": "Delete Event Subscription",
					"value": "Delete Event Subscription",
					"action": "Delete Event Subscription",
					"description": " Deletes an DMS event subscription. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription"
						}
					}
				},
				{
					"name": "Delete Fleet Advisor Collector",
					"value": "Delete Fleet Advisor Collector",
					"action": "Delete Fleet Advisor Collector",
					"description": "Deletes the specified Fleet Advisor collector.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector"
						}
					}
				},
				{
					"name": "Delete Fleet Advisor Databases",
					"value": "Delete Fleet Advisor Databases",
					"action": "Delete Fleet Advisor Databases",
					"description": "Deletes the specified Fleet Advisor collector databases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases"
						}
					}
				},
				{
					"name": "Delete Replication Instance",
					"value": "Delete Replication Instance",
					"action": "Delete Replication Instance",
					"description": "<p>Deletes the specified replication instance.</p> <note> <p>You must delete any migration tasks that are associated with the replication instance before you can delete it.</p> </note> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance"
						}
					}
				},
				{
					"name": "Delete Replication Subnet Group",
					"value": "Delete Replication Subnet Group",
					"action": "Delete Replication Subnet Group",
					"description": "Deletes a subnet group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup"
						}
					}
				},
				{
					"name": "Delete Replication Task",
					"value": "Delete Replication Task",
					"action": "Delete Replication Task",
					"description": "Deletes the specified replication task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask"
						}
					}
				},
				{
					"name": "Delete Replication Task Assessment Run",
					"value": "Delete Replication Task Assessment Run",
					"action": "Delete Replication Task Assessment Run",
					"description": "<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun"
						}
					}
				},
				{
					"name": "Describe Account Attributes",
					"value": "Describe Account Attributes",
					"action": "Describe Account Attributes",
					"description": "<p>Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region.</p> <p>This command does not take any parameters.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes"
						}
					}
				},
				{
					"name": "Describe Applicable Individual Assessments",
					"value": "Describe Applicable Individual Assessments",
					"action": "Describe Applicable Individual Assessments",
					"description": "<p>Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters.</p> <p>If you specify an existing migration task, this operation provides the default individual assessments you can specify for that task. Otherwise, the specified parameters model elements of a possible migration task on which to base a premigration assessment run.</p> <p>To use these migration task modeling parameters, you must specify an existing replication instance, a source database engine, a target database engine, and a migration type. This combination of parameters potentially limits the default individual assessments available for an assessment run created for a corresponding migration task.</p> <p>If you specify no parameters, this operation provides a list of all possible individual assessments that you can specify for an assessment run. If you specify any one of the task modeling parameters, you must specify all of them or the operation cannot provide a list of individual assessments. The only parameter that you can specify alone is for an existing migration task. The specified task definition then determines the default list of individual assessments that you can specify in an assessment run for the task.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments"
						}
					}
				},
				{
					"name": "Describe Certificates",
					"value": "Describe Certificates",
					"action": "Describe Certificates",
					"description": "Provides a description of the certificate.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates"
						}
					}
				},
				{
					"name": "Describe Connections",
					"value": "Describe Connections",
					"action": "Describe Connections",
					"description": "Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections"
						}
					}
				},
				{
					"name": "Describe Endpoint Settings",
					"value": "Describe Endpoint Settings",
					"action": "Describe Endpoint Settings",
					"description": "Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings"
						}
					}
				},
				{
					"name": "Describe Endpoint Types",
					"value": "Describe Endpoint Types",
					"action": "Describe Endpoint Types",
					"description": "Returns information about the type of endpoints available.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes"
						}
					}
				},
				{
					"name": "Describe Endpoints",
					"value": "Describe Endpoints",
					"action": "Describe Endpoints",
					"description": "Returns information about the endpoints for your account in the current region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints"
						}
					}
				},
				{
					"name": "Describe Event Categories",
					"value": "Describe Event Categories",
					"action": "Describe Event Categories",
					"description": "Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html\">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories"
						}
					}
				},
				{
					"name": "Describe Event Subscriptions",
					"value": "Describe Event Subscriptions",
					"action": "Describe Event Subscriptions",
					"description": "<p>Lists all the event subscriptions for a customer account. The description of a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>. </p> <p>If you specify <code>SubscriptionName</code>, this action lists the description for that subscription.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions"
						}
					}
				},
				{
					"name": "Describe Events",
					"value": "Describe Events",
					"action": "Describe Events",
					"description": " Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html\">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents"
						}
					}
				},
				{
					"name": "Describe Fleet Advisor Collectors",
					"value": "Describe Fleet Advisor Collectors",
					"action": "Describe Fleet Advisor Collectors",
					"description": "Returns a list of the Fleet Advisor collectors in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors"
						}
					}
				},
				{
					"name": "Describe Fleet Advisor Databases",
					"value": "Describe Fleet Advisor Databases",
					"action": "Describe Fleet Advisor Databases",
					"description": "Returns a list of Fleet Advisor databases in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases"
						}
					}
				},
				{
					"name": "Describe Fleet Advisor Lsa Analysis",
					"value": "Describe Fleet Advisor Lsa Analysis",
					"action": "Describe Fleet Advisor Lsa Analysis",
					"description": "Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis"
						}
					}
				},
				{
					"name": "Describe Fleet Advisor Schema Object Summary",
					"value": "Describe Fleet Advisor Schema Object Summary",
					"action": "Describe Fleet Advisor Schema Object Summary",
					"description": "Provides descriptions of the schemas discovered by your Fleet Advisor collectors.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary"
						}
					}
				},
				{
					"name": "Describe Fleet Advisor Schemas",
					"value": "Describe Fleet Advisor Schemas",
					"action": "Describe Fleet Advisor Schemas",
					"description": "Returns a list of schemas detected by Fleet Advisor Collectors in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas"
						}
					}
				},
				{
					"name": "Describe Orderable Replication Instances",
					"value": "Describe Orderable Replication Instances",
					"action": "Describe Orderable Replication Instances",
					"description": "Returns information about the replication instance types that can be created in the specified region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances"
						}
					}
				},
				{
					"name": "Describe Pending Maintenance Actions",
					"value": "Describe Pending Maintenance Actions",
					"action": "Describe Pending Maintenance Actions",
					"description": "For internal use only",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions"
						}
					}
				},
				{
					"name": "Describe Recommendation Limitations",
					"value": "Describe Recommendation Limitations",
					"action": "Describe Recommendation Limitations",
					"description": "Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations"
						}
					}
				},
				{
					"name": "Describe Recommendations",
					"value": "Describe Recommendations",
					"action": "Describe Recommendations",
					"description": "Returns a paginated list of target engine recommendations for your source databases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations"
						}
					}
				},
				{
					"name": "Describe Refresh Schemas Status",
					"value": "Describe Refresh Schemas Status",
					"action": "Describe Refresh Schemas Status",
					"description": "Returns the status of the RefreshSchemas operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus"
						}
					}
				},
				{
					"name": "Describe Replication Instance Task Logs",
					"value": "Describe Replication Instance Task Logs",
					"action": "Describe Replication Instance Task Logs",
					"description": "Returns information about the task logs for the specified task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs"
						}
					}
				},
				{
					"name": "Describe Replication Instances",
					"value": "Describe Replication Instances",
					"action": "Describe Replication Instances",
					"description": "Returns information about replication instances for your account in the current region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances"
						}
					}
				},
				{
					"name": "Describe Replication Subnet Groups",
					"value": "Describe Replication Subnet Groups",
					"action": "Describe Replication Subnet Groups",
					"description": "Returns information about the replication subnet groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups"
						}
					}
				},
				{
					"name": "Describe Replication Task Assessment Results",
					"value": "Describe Replication Task Assessment Results",
					"action": "Describe Replication Task Assessment Results",
					"description": "<p>Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results.</p> <p>For more information about DMS task assessments, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html\">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults"
						}
					}
				},
				{
					"name": "Describe Replication Task Assessment Runs",
					"value": "Describe Replication Task Assessment Runs",
					"action": "Describe Replication Task Assessment Runs",
					"description": "<p>Returns a paginated list of premigration assessment runs based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, replication instances, and assessment run status values.</p> <note> <p>This operation doesn't return information about individual assessments. For this information, see the <code>DescribeReplicationTaskIndividualAssessments</code> operation. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns"
						}
					}
				},
				{
					"name": "Describe Replication Task Individual Assessments",
					"value": "Describe Replication Task Individual Assessments",
					"action": "Describe Replication Task Individual Assessments",
					"description": "<p>Returns a paginated list of individual assessments based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments"
						}
					}
				},
				{
					"name": "Describe Replication Tasks",
					"value": "Describe Replication Tasks",
					"action": "Describe Replication Tasks",
					"description": "Returns information about replication tasks for your account in the current region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks"
						}
					}
				},
				{
					"name": "Describe Schemas",
					"value": "Describe Schemas",
					"action": "Describe Schemas",
					"description": "<p>Returns information about the schema for the specified endpoint.</p> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas"
						}
					}
				},
				{
					"name": "Describe Table Statistics",
					"value": "Describe Table Statistics",
					"action": "Describe Table Statistics",
					"description": "<p>Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted.</p> <p>Note that the \"last updated\" column the DMS console only indicates the time that DMS last updated the table statistics record for a table. It does not indicate the time of the last update to the table.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics"
						}
					}
				},
				{
					"name": "Import Certificate",
					"value": "Import Certificate",
					"action": "Import Certificate",
					"description": "Uploads the specified certificate.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html\"> <code>Tag</code> </a> data type description.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource"
						}
					}
				},
				{
					"name": "Modify Endpoint",
					"value": "Modify Endpoint",
					"action": "Modify Endpoint",
					"description": "<p>Modifies the specified endpoint.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint"
						}
					}
				},
				{
					"name": "Modify Event Subscription",
					"value": "Modify Event Subscription",
					"action": "Modify Event Subscription",
					"description": "Modifies an existing DMS event notification subscription. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription"
						}
					}
				},
				{
					"name": "Modify Replication Instance",
					"value": "Modify Replication Instance",
					"action": "Modify Replication Instance",
					"description": "<p>Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request.</p> <p>Some settings are applied during the maintenance window.</p> <p/>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance"
						}
					}
				},
				{
					"name": "Modify Replication Subnet Group",
					"value": "Modify Replication Subnet Group",
					"action": "Modify Replication Subnet Group",
					"description": "Modifies the settings for the specified replication subnet group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup"
						}
					}
				},
				{
					"name": "Modify Replication Task",
					"value": "Modify Replication Task",
					"action": "Modify Replication Task",
					"description": "<p>Modifies the specified replication task.</p> <p>You can't modify the task endpoints. The task must be stopped before you can modify it. </p> <p>For more information about DMS tasks, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html\">Working with Migration Tasks</a> in the <i>Database Migration Service User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask"
						}
					}
				},
				{
					"name": "Move Replication Task",
					"value": "Move Replication Task",
					"action": "Move Replication Task",
					"description": "Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask"
						}
					}
				},
				{
					"name": "Reboot Replication Instance",
					"value": "Reboot Replication Instance",
					"action": "Reboot Replication Instance",
					"description": "Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance"
						}
					}
				},
				{
					"name": "Refresh Schemas",
					"value": "Refresh Schemas",
					"action": "Refresh Schemas",
					"description": "Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas"
						}
					}
				},
				{
					"name": "Reload Tables",
					"value": "Reload Tables",
					"action": "Reload Tables",
					"description": "<p>Reloads the target database table with the source data. </p> <p>You can only use this operation with a task in the <code>RUNNING</code> state, otherwise the service will throw an <code>InvalidResourceStateFault</code> exception.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.ReloadTables"
						}
					}
				},
				{
					"name": "Remove Tags From Resource",
					"value": "Remove Tags From Resource",
					"action": "Remove Tags From Resource",
					"description": "Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html\"> <code>Tag</code> </a> data type description.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource"
						}
					}
				},
				{
					"name": "Run Fleet Advisor Lsa Analysis",
					"value": "Run Fleet Advisor Lsa Analysis",
					"action": "Run Fleet Advisor Lsa Analysis",
					"description": "Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis"
						}
					}
				},
				{
					"name": "Start Recommendations",
					"value": "Start Recommendations",
					"action": "Start Recommendations",
					"description": "<p>Starts the analysis of your source database to provide recommendations of target engines.</p> <p>You can create recommendations for multiple source databases using <a href=\"https://docs.aws.amazon.com/dms/latest/APIReference/API_BatchStartRecommendations.html\">BatchStartRecommendations</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations"
						}
					}
				},
				{
					"name": "Start Replication Task",
					"value": "Start Replication Task",
					"action": "Start Replication Task",
					"description": "<p>Starts the replication task.</p> <p>For more information about DMS tasks, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html\">Working with Migration Tasks </a> in the <i>Database Migration Service User Guide.</i> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask"
						}
					}
				},
				{
					"name": "Start Replication Task Assessment",
					"value": "Start Replication Task Assessment",
					"action": "Start Replication Task Assessment",
					"description": "<p> Starts the replication task assessment for unsupported data types in the source database. </p> <p>You can only use this operation for a task if the following conditions are true:</p> <ul> <li> <p>The task must be in the <code>stopped</code> state.</p> </li> <li> <p>The task must have successful connections to the source and target.</p> </li> </ul> <p>If either of these conditions are not met, an <code>InvalidResourceStateFault</code> error will result. </p> <p>For information about DMS task assessments, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html\">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment"
						}
					}
				},
				{
					"name": "Start Replication Task Assessment Run",
					"value": "Start Replication Task Assessment Run",
					"action": "Start Replication Task Assessment Run",
					"description": "<p>Starts a new premigration assessment run for one or more individual assessments of a migration task.</p> <p>The assessments that you can specify depend on the source and target database engine and the migration type defined for the given task. To run this operation, your migration task must already be created. After you run this operation, you can review the status of each individual assessment. You can also run the migration task manually after the assessment run and its individual assessments complete.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun"
						}
					}
				},
				{
					"name": "Stop Replication Task",
					"value": "Stop Replication Task",
					"action": "Stop Replication Task",
					"description": "Stops the replication task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask"
						}
					}
				},
				{
					"name": "Test Connection",
					"value": "Test Connection",
					"action": "Test Connection",
					"description": "Tests the connection between the replication instance and the endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.TestConnection"
						}
					}
				},
				{
					"name": "Update Subscriptions To Event Bridge",
					"value": "Update Subscriptions To Event Bridge",
					"action": "Update Subscriptions To Event Bridge",
					"description": "<p>Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.6 or higher. If any replication instances are from versions earlier than 3.4.6, the operation raises an error and tells you to upgrade these instances to version 3.4.6 or higher. To enable migration regardless of version, set the <code>Force</code> option to true. However, if you don't upgrade instances earlier than version 3.4.6, some types of events might not be available when you use Amazon EventBridge.</p> <p>To call this operation, make sure that you have certain permissions added to your user account. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html#CHAP_Events-migrate-to-eventbridge\">Migrating event subscriptions to Amazon EventBridge</a> in the <i>Amazon Web Services Database Migration Service User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.AddTagsToResource",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Add Tags To Resource",
					"value": "AmazonDMSv20160101.AddTagsToResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "<p>Identifies the DMS resource to which tags should be added. The value for this parameter is an Amazon Resource Name (ARN).</p> <p>For DMS, you can tag a replication instance, an endpoint, or a replication task.</p>",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ApplyPendingMaintenanceAction",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Apply Pending Maintenance Action",
					"value": "AmazonDMSv20160101.ApplyPendingMaintenanceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies to.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Apply Action",
			"name": "ApplyAction",
			"type": "string",
			"default": "",
			"description": "<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>os-upgrade</code>, <code>system-update</code>, <code>db-upgrade</code> </p>",
			"routing": {
				"send": {
					"property": "ApplyAction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Opt In Type",
			"name": "OptInType",
			"type": "string",
			"default": "",
			"description": "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo an opt-in request of type <code>immediate</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "OptInType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Pending Maintenance Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.BatchStartRecommendations",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Batch Start Recommendations",
					"value": "AmazonDMSv20160101.BatchStartRecommendations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "Data",
			"type": "json",
			"default": "[\n  {\n    \"Settings\": {}\n  }\n]",
			"description": "Provides information about source databases to analyze. After this analysis, Fleet Advisor recommends target engines for each source database.",
			"routing": {
				"send": {
					"property": "Data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CancelReplicationTaskAssessmentRun",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Cancel Replication Task Assessment Run",
					"value": "AmazonDMSv20160101.CancelReplicationTaskAssessmentRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Assessment Run Arn",
			"name": "ReplicationTaskAssessmentRunArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) of the premigration assessment run to be canceled.",
			"routing": {
				"send": {
					"property": "ReplicationTaskAssessmentRunArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateEndpoint",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Endpoint",
					"value": "AmazonDMSv20160101.CreateEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Identifier",
			"name": "EndpointIdentifier",
			"type": "string",
			"default": "",
			"description": "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive hyphens.",
			"routing": {
				"send": {
					"property": "EndpointIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Type",
			"name": "EndpointType",
			"type": "options",
			"default": "source",
			"description": "The type of endpoint. Valid values are <code>source</code> and <code>target</code>.",
			"options": [
				{
					"name": "Source",
					"value": "source"
				},
				{
					"name": "Target",
					"value": "target"
				}
			],
			"routing": {
				"send": {
					"property": "EndpointType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Engine Name",
			"name": "EngineName",
			"type": "string",
			"default": "",
			"description": "The type of engine for the endpoint. Valid values, depending on the <code>EndpointType</code> value, include <code>\"mysql\"</code>, <code>\"oracle\"</code>, <code>\"postgres\"</code>, <code>\"mariadb\"</code>, <code>\"aurora\"</code>, <code>\"aurora-postgresql\"</code>, <code>\"opensearch\"</code>, <code>\"redshift\"</code>, <code>\"s3\"</code>, <code>\"db2\"</code>, <code>\"db2-zos\"</code>, <code>\"azuredb\"</code>, <code>\"sybase\"</code>, <code>\"dynamodb\"</code>, <code>\"mongodb\"</code>, <code>\"kinesis\"</code>, <code>\"kafka\"</code>, <code>\"elasticsearch\"</code>, <code>\"docdb\"</code>, <code>\"sqlserver\"</code>, <code>\"neptune\"</code>, and <code>\"babelfish\"</code>.",
			"routing": {
				"send": {
					"property": "EngineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name to be used to log in to the endpoint database.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password to be used to log in to the endpoint database.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Server Name",
			"name": "ServerName",
			"type": "string",
			"default": "",
			"description": "The name of the server where the endpoint database resides.",
			"routing": {
				"send": {
					"property": "ServerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"type": "number",
			"default": 0,
			"description": "The port used by the endpoint database.",
			"routing": {
				"send": {
					"property": "Port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName. To migrate to a specific database, use this setting and <code>targetDbType</code>.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Extra Connection Attributes",
			"name": "ExtraConnectionAttributes",
			"type": "string",
			"default": "",
			"description": "Additional attributes associated with the connection. Each attribute is specified as a name-value pair associated by an equal sign (=). Multiple attributes are separated by a semicolon (;) with no additional white space. For information on the attributes available for connecting your source or target endpoint, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Endpoints.html\">Working with DMS Endpoints</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "ExtraConnectionAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"type": "string",
			"default": "",
			"description": "<p>An KMS key identifier that is used to encrypt the connection parameters for the endpoint.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
			"routing": {
				"send": {
					"property": "KmsKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the endpoint.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Certificate Arn",
			"name": "CertificateArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the certificate.",
			"routing": {
				"send": {
					"property": "CertificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "SSL Mode",
			"name": "SslMode",
			"type": "options",
			"default": "none",
			"description": "The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is <code>none</code> ",
			"options": [
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "Require",
					"value": "require"
				},
				{
					"name": "Verify Ca",
					"value": "verify-ca"
				},
				{
					"name": "Verify Full",
					"value": "verify-full"
				}
			],
			"routing": {
				"send": {
					"property": "SslMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Service Access Role Arn",
			"name": "ServiceAccessRoleArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) for the service access role that you want to use to create the endpoint. The role must allow the <code>iam:PassRole</code> action.",
			"routing": {
				"send": {
					"property": "ServiceAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "External Table Definition",
			"name": "ExternalTableDefinition",
			"type": "string",
			"default": "",
			"description": "The external table definition. ",
			"routing": {
				"send": {
					"property": "ExternalTableDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Dynamo DB Settings",
			"name": "DynamoDbSettings",
			"type": "json",
			"default": "{}",
			"description": "Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping\">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "DynamoDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "S 3 Settings",
			"name": "S3Settings",
			"type": "json",
			"default": "{\n  \"ExternalTableDefinition\": {},\n  \"CsvRowDelimiter\": {},\n  \"CsvDelimiter\": {},\n  \"BucketFolder\": {},\n  \"BucketName\": {},\n  \"CompressionType\": {},\n  \"EncryptionMode\": {},\n  \"ServerSideEncryptionKmsKeyId\": {},\n  \"DataFormat\": {},\n  \"EncodingType\": {},\n  \"DictPageSizeLimit\": {},\n  \"RowGroupLength\": {},\n  \"DataPageSize\": {},\n  \"ParquetVersion\": {},\n  \"EnableStatistics\": {},\n  \"IncludeOpForFullLoad\": {},\n  \"CdcInsertsOnly\": {},\n  \"TimestampColumnName\": {},\n  \"ParquetTimestampInMillisecond\": {},\n  \"CdcInsertsAndUpdates\": {},\n  \"DatePartitionEnabled\": {},\n  \"DatePartitionSequence\": {},\n  \"DatePartitionDelimiter\": {},\n  \"UseCsvNoSupValue\": {},\n  \"CsvNoSupValue\": {},\n  \"PreserveTransactions\": {},\n  \"CdcPath\": {},\n  \"UseTaskStartTimeForFullLoadTimestamp\": {},\n  \"CannedAclForObjects\": {},\n  \"AddColumnName\": {},\n  \"CdcMaxBatchInterval\": {},\n  \"CdcMinFileSize\": {},\n  \"CsvNullValue\": {},\n  \"IgnoreHeaderRows\": {},\n  \"MaxFileSize\": {},\n  \"Rfc4180\": {},\n  \"DatePartitionTimezone\": {},\n  \"AddTrailingPaddingCharacter\": {},\n  \"ExpectedBucketOwner\": {},\n  \"GlueCatalogGeneration\": {}\n}",
			"description": "Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring\">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "S3Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Dms Transfer Settings",
			"name": "DmsTransferSettings",
			"type": "json",
			"default": "{\n  \"BucketName\": {}\n}",
			"description": "<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Possible settings include the following:</p> <ul> <li> <p> <code>ServiceAccessRoleArn</code> - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p> <code>BucketName</code> - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ \"ServiceAccessRoleArn\": \"string\", \"BucketName\": \"string\", } </code> </p>",
			"routing": {
				"send": {
					"property": "DmsTransferSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Mongo DB Settings",
			"name": "MongoDbSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"ServerName\": {},\n  \"Port\": {},\n  \"DatabaseName\": {},\n  \"AuthType\": {},\n  \"AuthMechanism\": {},\n  \"NestingLevel\": {},\n  \"ExtractDocId\": {},\n  \"DocsToInvestigate\": {},\n  \"AuthSource\": {},\n  \"KmsKeyId\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration\">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MongoDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Kinesis Settings",
			"name": "KinesisSettings",
			"type": "json",
			"default": "{\n  \"MessageFormat\": {},\n  \"ServiceAccessRoleArn\": {},\n  \"IncludeTransactionDetails\": {},\n  \"IncludePartitionValue\": {},\n  \"PartitionIncludeSchemaTable\": {},\n  \"IncludeTableAlterOperations\": {},\n  \"IncludeControlDetails\": {},\n  \"IncludeNullAndEmpty\": {},\n  \"NoHexPrefix\": {}\n}",
			"description": "Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping\">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "KinesisSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Kafka Settings",
			"name": "KafkaSettings",
			"type": "json",
			"default": "{\n  \"Topic\": {},\n  \"MessageFormat\": {},\n  \"IncludeTransactionDetails\": {},\n  \"IncludePartitionValue\": {},\n  \"PartitionIncludeSchemaTable\": {},\n  \"IncludeTableAlterOperations\": {},\n  \"IncludeControlDetails\": {},\n  \"MessageMaxBytes\": {},\n  \"IncludeNullAndEmpty\": {},\n  \"SecurityProtocol\": {},\n  \"SslClientCertificateArn\": {},\n  \"SslClientKeyArn\": {},\n  \"SslClientKeyPassword\": {},\n  \"SslCaCertificateArn\": {},\n  \"SaslUsername\": {},\n  \"SaslPassword\": {},\n  \"NoHexPrefix\": {},\n  \"SaslMechanism\": {}\n}",
			"description": "Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping\">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "KafkaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Settings",
			"name": "ElasticsearchSettings",
			"type": "json",
			"default": "{\n  \"EndpointUri\": {},\n  \"FullLoadErrorPercentage\": {},\n  \"ErrorRetryDuration\": {},\n  \"UseNewMappingType\": {}\n}",
			"description": "Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration\">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide</i>.",
			"routing": {
				"send": {
					"property": "ElasticsearchSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Neptune Settings",
			"name": "NeptuneSettings",
			"type": "json",
			"default": "{\n  \"S3BucketName\": {},\n  \"S3BucketFolder\": {},\n  \"ErrorRetryDuration\": {},\n  \"MaxFileSize\": {},\n  \"MaxRetryCount\": {},\n  \"IamAuthEnabled\": {}\n}",
			"description": "Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings\">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "NeptuneSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Redshift Settings",
			"name": "RedshiftSettings",
			"type": "json",
			"default": "{\n  \"AfterConnectScript\": {},\n  \"BucketFolder\": {},\n  \"BucketName\": {},\n  \"CaseSensitiveNames\": {},\n  \"CompUpdate\": {},\n  \"ConnectionTimeout\": {},\n  \"DatabaseName\": {},\n  \"DateFormat\": {},\n  \"EmptyAsNull\": {},\n  \"EncryptionMode\": {},\n  \"ExplicitIds\": {},\n  \"FileTransferUploadStreams\": {},\n  \"LoadTimeout\": {},\n  \"MaxFileSize\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"RemoveQuotes\": {},\n  \"ReplaceInvalidChars\": {},\n  \"ReplaceChars\": {},\n  \"ServerName\": {},\n  \"ServiceAccessRoleArn\": {},\n  \"ServerSideEncryptionKmsKeyId\": {},\n  \"TimeFormat\": {},\n  \"TrimBlanks\": {},\n  \"TruncateColumns\": {},\n  \"Username\": {},\n  \"WriteBufferSize\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"MapBooleanAsBoolean\": {}\n}",
			"description": "Provides information that defines an Amazon Redshift endpoint.",
			"routing": {
				"send": {
					"property": "RedshiftSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Postgre SQL Settings",
			"name": "PostgreSQLSettings",
			"type": "json",
			"default": "{\n  \"CaptureDdls\": {},\n  \"MaxFileSize\": {},\n  \"DatabaseName\": {},\n  \"DdlArtifactsSchema\": {},\n  \"ExecuteTimeout\": {},\n  \"FailTasksOnLobTruncation\": {},\n  \"HeartbeatEnable\": {},\n  \"HeartbeatSchema\": {},\n  \"HeartbeatFrequency\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"SlotName\": {},\n  \"PluginName\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"MapBooleanAsBoolean\": {}\n}",
			"description": "Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib\">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib\"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "PostgreSQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "My SQL Settings",
			"name": "MySQLSettings",
			"type": "json",
			"default": "{\n  \"CleanSourceMetadataOnMismatch\": {},\n  \"DatabaseName\": {},\n  \"EventsPollInterval\": {},\n  \"TargetDbType\": {},\n  \"MaxFileSize\": {},\n  \"ParallelLoadThreads\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"ServerTimezone\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib\">Extra connection attributes when using MySQL as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib\">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MySQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Oracle Settings",
			"name": "OracleSettings",
			"type": "json",
			"default": "{\n  \"ArchivedLogDestId\": {},\n  \"AdditionalArchivedLogDestId\": {},\n  \"ExtraArchivedLogDestIds\": {},\n  \"AllowSelectNestedTables\": {},\n  \"ParallelAsmReadThreads\": {},\n  \"ReadAheadBlocks\": {},\n  \"AccessAlternateDirectly\": {},\n  \"UseAlternateFolderForOnline\": {},\n  \"OraclePathPrefix\": {},\n  \"UsePathPrefix\": {},\n  \"ReplacePathPrefix\": {},\n  \"EnableHomogenousTablespace\": {},\n  \"DirectPathNoLog\": {},\n  \"ArchivedLogsOnly\": {},\n  \"AsmPassword\": {},\n  \"AsmServer\": {},\n  \"AsmUser\": {},\n  \"CharLengthSemantics\": {},\n  \"DatabaseName\": {},\n  \"DirectPathParallelLoad\": {},\n  \"FailTasksOnLobTruncation\": {},\n  \"NumberDatatypeScale\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ReadTableSpaceName\": {},\n  \"RetryInterval\": {},\n  \"SecurityDbEncryption\": {},\n  \"SecurityDbEncryptionName\": {},\n  \"ServerName\": {},\n  \"SpatialDataOptionToGeoJsonFunctionName\": {},\n  \"StandbyDelayTime\": {},\n  \"Username\": {},\n  \"UseBFile\": {},\n  \"UseDirectPathFullLoad\": {},\n  \"UseLogminerReader\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"SecretsManagerOracleAsmAccessRoleArn\": {},\n  \"SecretsManagerOracleAsmSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"ConvertTimestampWithZoneToUTC\": {}\n}",
			"description": "Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib\">Extra connection attributes when using Oracle as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib\"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "OracleSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Sybase Settings",
			"name": "SybaseSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib\">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib\">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "SybaseSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Microsoft SQL Server Settings",
			"name": "MicrosoftSQLServerSettings",
			"type": "json",
			"default": "{\n  \"BcpPacketSize\": {},\n  \"DatabaseName\": {},\n  \"ControlTablesFileGroup\": {},\n  \"Password\": {},\n  \"QuerySingleAlwaysOnNode\": {},\n  \"ReadBackupOnly\": {},\n  \"SafeguardPolicy\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"UseBcpFullLoad\": {},\n  \"UseThirdPartyBackupDevice\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"TlogAccessMode\": {},\n  \"ForceLobLookup\": {}\n}",
			"description": "Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib\">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib\"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MicrosoftSQLServerSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "IBM DB 2 Settings",
			"name": "IBMDb2Settings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"SetDataCaptureChanges\": {},\n  \"CurrentLsn\": {},\n  \"MaxKBytesPerRead\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib\">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "IBMDb2Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"type": "string",
			"default": "",
			"description": "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
			"routing": {
				"send": {
					"property": "ResourceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Doc DB Settings",
			"name": "DocDbSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"ServerName\": {},\n  \"Port\": {},\n  \"DatabaseName\": {},\n  \"NestingLevel\": {},\n  \"ExtractDocId\": {},\n  \"DocsToInvestigate\": {},\n  \"KmsKeyId\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Provides information that defines a DocumentDB endpoint.",
			"routing": {
				"send": {
					"property": "DocDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Redis Settings",
			"name": "RedisSettings",
			"type": "json",
			"default": "{\n  \"Port\": {},\n  \"SslSecurityProtocol\": {},\n  \"AuthType\": {},\n  \"AuthUserName\": {},\n  \"AuthPassword\": {},\n  \"SslCaCertificateArn\": {}\n}",
			"description": "Settings in JSON format for the target Redis endpoint.",
			"routing": {
				"send": {
					"property": "RedisSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GCP My SQL Settings",
			"name": "GcpMySQLSettings",
			"type": "json",
			"default": "{\n  \"CleanSourceMetadataOnMismatch\": {},\n  \"DatabaseName\": {},\n  \"EventsPollInterval\": {},\n  \"TargetDbType\": {},\n  \"MaxFileSize\": {},\n  \"ParallelLoadThreads\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"ServerTimezone\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source GCP MySQL endpoint.",
			"routing": {
				"send": {
					"property": "GcpMySQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Event Subscription",
					"value": "AmazonDMSv20160101.CreateEventSubscription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"type": "string",
			"default": "",
			"description": "The name of the DMS event notification subscription. This name must be less than 255 characters.",
			"routing": {
				"send": {
					"property": "SubscriptionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sns Topic Arn",
			"name": "SnsTopicArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it. ",
			"routing": {
				"send": {
					"property": "SnsTopicArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"type": "string",
			"default": "",
			"description": "<p> The type of DMS resource that generates the events. For example, if you want to be notified of events generated by a replication instance, you set this parameter to <code>replication-instance</code>. If this value isn't specified, all events are returned. </p> <p>Valid values: <code>replication-instance</code> | <code>replication-task</code> </p>",
			"routing": {
				"send": {
					"property": "SourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of event categories for a source type that you want to subscribe to. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html\">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "EventCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Ids",
			"name": "SourceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of identifiers for which DMS provides notification events.</p> <p>If you don't specify a value, notifications are provided for all sources.</p> <p>If you specify multiple values, they must be of the same type. For example, if you specify a database instance ID, then all of the other values must be database instance IDs.</p>",
			"routing": {
				"send": {
					"property": "SourceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "Enabled",
			"type": "boolean",
			"default": true,
			"description": " A Boolean value; set to <code>true</code> to activate the subscription, or set to <code>false</code> to create the subscription but not activate it. ",
			"routing": {
				"send": {
					"property": "Enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the event subscription.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateFleetAdvisorCollector",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Fleet Advisor Collector",
					"value": "AmazonDMSv20160101.CreateFleetAdvisorCollector"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Collector Name",
			"name": "CollectorName",
			"type": "string",
			"default": "",
			"description": "The name of your Fleet Advisor collector (for example, <code>sample-collector</code>).",
			"routing": {
				"send": {
					"property": "CollectorName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A summary description of your Fleet Advisor collector.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Access Role Arn",
			"name": "ServiceAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role that grants permissions to access the specified Amazon S3 bucket.",
			"routing": {
				"send": {
					"property": "ServiceAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "S 3 Bucket Name",
			"name": "S3BucketName",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata.",
			"routing": {
				"send": {
					"property": "S3BucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateReplicationInstance",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Replication Instance",
					"value": "AmazonDMSv20160101.CreateReplicationInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Identifier",
			"name": "ReplicationInstanceIdentifier",
			"type": "string",
			"default": "",
			"description": "<p>The replication instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
			"routing": {
				"send": {
					"property": "ReplicationInstanceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Allocated Storage",
			"name": "AllocatedStorage",
			"type": "number",
			"default": 0,
			"description": "The amount of storage (in gigabytes) to be initially allocated for the replication instance.",
			"routing": {
				"send": {
					"property": "AllocatedStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Class",
			"name": "ReplicationInstanceClass",
			"type": "string",
			"default": "",
			"description": "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>\"dms.c4.large\"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth\"> Selecting the right DMS replication instance for your migration</a>. </p>",
			"routing": {
				"send": {
					"property": "ReplicationInstanceClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ",
			"routing": {
				"send": {
					"property": "VpcSecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Availability Zone",
			"name": "AvailabilityZone",
			"type": "string",
			"default": "",
			"description": "The Availability Zone where the replication instance will be created. The default value is a random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for example: <code>us-east-1d</code> ",
			"routing": {
				"send": {
					"property": "AvailabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Replication Subnet Group Identifier",
			"name": "ReplicationSubnetGroupIdentifier",
			"type": "string",
			"default": "",
			"description": "A subnet group to associate with the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"type": "string",
			"default": "",
			"description": "<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>Default: A 30-minute window selected at random from an 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun</p> <p>Constraints: Minimum 30-minute window.</p>",
			"routing": {
				"send": {
					"property": "PreferredMaintenanceWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Multi AZ",
			"name": "MultiAZ",
			"type": "boolean",
			"default": true,
			"description": " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
			"routing": {
				"send": {
					"property": "MultiAZ",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"type": "string",
			"default": "",
			"description": "<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p>",
			"routing": {
				"send": {
					"property": "EngineVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Auto Minor Version Upgrade",
			"name": "AutoMinorVersionUpgrade",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that indicates whether minor engine upgrades are applied automatically to the replication instance during the maintenance window. This parameter defaults to <code>true</code>.</p> <p>Default: <code>true</code> </p> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you create a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you create a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter. </p>",
			"routing": {
				"send": {
					"property": "AutoMinorVersionUpgrade",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the replication instance.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Kms Key ID",
			"name": "KmsKeyId",
			"type": "string",
			"default": "",
			"description": "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
			"routing": {
				"send": {
					"property": "KmsKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Publicly Accessible",
			"name": "PubliclyAccessible",
			"type": "boolean",
			"default": true,
			"description": " Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. ",
			"routing": {
				"send": {
					"property": "PubliclyAccessible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Servers",
			"name": "DnsNameServers",
			"type": "string",
			"default": "",
			"description": "A list of custom DNS name servers supported for the replication instance to access your on-premise source or target database. This list overrides the default name servers supported by the replication instance. You can specify a comma-separated list of internet addresses for up to four on-premise DNS name servers. For example: <code>\"1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4\"</code> ",
			"routing": {
				"send": {
					"property": "DnsNameServers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"type": "string",
			"default": "",
			"description": "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
			"routing": {
				"send": {
					"property": "ResourceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Network Type",
			"name": "NetworkType",
			"type": "string",
			"default": "",
			"description": "The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.",
			"routing": {
				"send": {
					"property": "NetworkType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateReplicationSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Replication Subnet Group",
					"value": "AmazonDMSv20160101.CreateReplicationSubnetGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Subnet Group Identifier",
			"name": "ReplicationSubnetGroupIdentifier",
			"type": "string",
			"default": "",
			"description": "<p>The name for the replication subnet group. This value is stored as a lowercase string.</p> <p>Constraints: Must contain no more than 255 alphanumeric characters, periods, spaces, underscores, or hyphens. Must not be \"default\".</p> <p>Example: <code>mySubnetgroup</code> </p>",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Subnet Group Description",
			"name": "ReplicationSubnetGroupDescription",
			"type": "string",
			"default": "",
			"description": "The description for the subnet group.",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "One or more subnet IDs to be assigned to the subnet group.",
			"routing": {
				"send": {
					"property": "SubnetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the subnet group.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.CreateReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Create Replication Task",
					"value": "AmazonDMSv20160101.CreateReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Identifier",
			"name": "ReplicationTaskIdentifier",
			"type": "string",
			"default": "",
			"description": "<p>An identifier for the replication task.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ReplicationTaskIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Endpoint Arn",
			"name": "SourceEndpointArn",
			"type": "string",
			"default": "",
			"description": "An Amazon Resource Name (ARN) that uniquely identifies the source endpoint.",
			"routing": {
				"send": {
					"property": "SourceEndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Endpoint Arn",
			"name": "TargetEndpointArn",
			"type": "string",
			"default": "",
			"description": "An Amazon Resource Name (ARN) that uniquely identifies the target endpoint.",
			"routing": {
				"send": {
					"property": "TargetEndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Migration Type",
			"name": "MigrationType",
			"type": "options",
			"default": "full-load",
			"description": "The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ",
			"options": [
				{
					"name": "Full Load",
					"value": "full-load"
				},
				{
					"name": "Cdc",
					"value": "cdc"
				},
				{
					"name": "Full Load And Cdc",
					"value": "full-load-and-cdc"
				}
			],
			"routing": {
				"send": {
					"property": "MigrationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Table Mappings",
			"name": "TableMappings",
			"type": "string",
			"default": "",
			"description": "The table mappings for the task, in JSON format. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TableMapping.html\">Using Table Mapping to Specify Task Settings</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "TableMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Replication Task Settings",
			"name": "ReplicationTaskSettings",
			"type": "string",
			"default": "",
			"description": "Overall settings for the task, in JSON format. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.html\">Specifying Task Settings for Database Migration Service Tasks</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "ReplicationTaskSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Time",
			"name": "CdcStartTime",
			"type": "string",
			"default": "",
			"description": "<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>",
			"routing": {
				"send": {
					"property": "CdcStartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Position",
			"name": "CdcStartPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position \"checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93\"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib\">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>",
			"routing": {
				"send": {
					"property": "CdcStartPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Stop Position",
			"name": "CdcStopPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>",
			"routing": {
				"send": {
					"property": "CdcStopPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "One or more tags to be assigned to the replication task.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Task Data",
			"name": "TaskData",
			"type": "string",
			"default": "",
			"description": "Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html\">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "TaskData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"type": "string",
			"default": "",
			"description": "A friendly name for the resource identifier at the end of the <code>EndpointArn</code> response parameter that is returned in the created <code>Endpoint</code> object. The value for this parameter can have up to 31 characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as <code>Example-App-ARN1</code>. For example, this value might result in the <code>EndpointArn</code> value <code>arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1</code>. If you don't specify a <code>ResourceIdentifier</code> value, DMS generates a default identifier value for the end of <code>EndpointArn</code>.",
			"routing": {
				"send": {
					"property": "ResourceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteCertificate",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Certificate",
					"value": "AmazonDMSv20160101.DeleteCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Arn",
			"name": "CertificateArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the certificate.",
			"routing": {
				"send": {
					"property": "CertificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteConnection",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Connection",
					"value": "AmazonDMSv20160101.DeleteConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteEndpoint",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Endpoint",
					"value": "AmazonDMSv20160101.DeleteEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Event Subscription",
					"value": "AmazonDMSv20160101.DeleteEventSubscription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"type": "string",
			"default": "",
			"description": "The name of the DMS event notification subscription to be deleted.",
			"routing": {
				"send": {
					"property": "SubscriptionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteFleetAdvisorCollector",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Fleet Advisor Collector",
					"value": "AmazonDMSv20160101.DeleteFleetAdvisorCollector"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Collector Referenced ID",
			"name": "CollectorReferencedId",
			"type": "string",
			"default": "",
			"description": "The reference ID of the Fleet Advisor collector to delete.",
			"routing": {
				"send": {
					"property": "CollectorReferencedId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Collector"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteFleetAdvisorDatabases",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Fleet Advisor Databases",
					"value": "AmazonDMSv20160101.DeleteFleetAdvisorDatabases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database Ids",
			"name": "DatabaseIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The IDs of the Fleet Advisor collector databases to delete.",
			"routing": {
				"send": {
					"property": "DatabaseIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteReplicationInstance",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Replication Instance",
					"value": "AmazonDMSv20160101.DeleteReplicationInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance to be deleted.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteReplicationSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Replication Subnet Group",
					"value": "AmazonDMSv20160101.DeleteReplicationSubnetGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Subnet Group Identifier",
			"name": "ReplicationSubnetGroupIdentifier",
			"type": "string",
			"default": "",
			"description": "The subnet group name of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Replication Task",
					"value": "AmazonDMSv20160101.DeleteReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication task to be deleted.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Delete Replication Task Assessment Run",
					"value": "AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Assessment Run Arn",
			"name": "ReplicationTaskAssessmentRunArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) of the premigration assessment run to be deleted.",
			"routing": {
				"send": {
					"property": "ReplicationTaskAssessmentRunArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeAccountAttributes",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Account Attributes",
					"value": "AmazonDMSv20160101.DescribeAccountAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeApplicableIndividualAssessments",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Applicable Individual Assessments",
					"value": "AmazonDMSv20160101.DescribeApplicableIndividualAssessments"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "ARN of a replication instance on which you want to base the default list of individual assessments.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Source Engine Name",
			"name": "SourceEngineName",
			"type": "string",
			"default": "",
			"description": "Name of a database engine that the specified replication instance supports as a source.",
			"routing": {
				"send": {
					"property": "SourceEngineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Target Engine Name",
			"name": "TargetEngineName",
			"type": "string",
			"default": "",
			"description": "Name of a database engine that the specified replication instance supports as a target.",
			"routing": {
				"send": {
					"property": "TargetEngineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Migration Type",
			"name": "MigrationType",
			"type": "options",
			"default": "full-load",
			"description": "Name of the migration type that each provided individual assessment must support.",
			"options": [
				{
					"name": "Full Load",
					"value": "full-load"
				},
				{
					"name": "Cdc",
					"value": "cdc"
				},
				{
					"name": "Full Load And Cdc",
					"value": "full-load-and-cdc"
				}
			],
			"routing": {
				"send": {
					"property": "MigrationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "Optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Applicable Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeCertificates",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Certificates",
					"value": "AmazonDMSv20160101.DescribeCertificates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 10</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeConnections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeConnections",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Connections",
					"value": "AmazonDMSv20160101.DescribeConnections"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEndpointSettings",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Endpoint Settings",
					"value": "AmazonDMSv20160101.DescribeEndpointSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Engine Name",
			"name": "EngineName",
			"type": "string",
			"default": "",
			"description": "The databse engine used for your source or target endpoint.",
			"routing": {
				"send": {
					"property": "EngineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEndpointTypes",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Endpoint Types",
					"value": "AmazonDMSv20160101.DescribeEndpointTypes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoint Types"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEndpoints",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Endpoints",
					"value": "AmazonDMSv20160101.DescribeEndpoints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEventCategories",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Event Categories",
					"value": "AmazonDMSv20160101.DescribeEventCategories"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"type": "string",
			"default": "",
			"description": "<p> The type of DMS resource that generates events. </p> <p>Valid values: replication-instance | replication-task</p>",
			"routing": {
				"send": {
					"property": "SourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "Filters applied to the event categories.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEventSubscriptions",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Event Subscriptions",
					"value": "AmazonDMSv20160101.DescribeEventSubscriptions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"type": "string",
			"default": "",
			"description": "The name of the DMS event subscription to be described.",
			"routing": {
				"send": {
					"property": "SubscriptionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Event Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeEvents",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Events",
					"value": "AmazonDMSv20160101.DescribeEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Source Identifier",
			"name": "SourceIdentifier",
			"type": "string",
			"default": "",
			"description": " The identifier of an event source.",
			"routing": {
				"send": {
					"property": "SourceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"type": "options",
			"default": "replication-instance",
			"description": "<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>",
			"options": [
				{
					"name": "Replication Instance",
					"value": "replication-instance"
				}
			],
			"routing": {
				"send": {
					"property": "SourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The start time for the events to be listed.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The end time for the events to be listed.",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "Duration",
			"type": "number",
			"default": 0,
			"description": "The duration of the events to be listed.",
			"routing": {
				"send": {
					"property": "Duration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of event categories for the source type that you've chosen.",
			"routing": {
				"send": {
					"property": "EventCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "Filters applied to events. The only valid filter is <code>replication-instance-id</code>.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeFleetAdvisorCollectors",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Fleet Advisor Collectors",
					"value": "AmazonDMSv20160101.DescribeFleetAdvisorCollectors"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name=\"collector-referenced-id\",Values=\"d4610ac5-e323-4ad9-bc50-eaf7249dfe9d\"</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Sets the maximum number of records returned in the response.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Collectors"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeFleetAdvisorDatabases",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Fleet Advisor Databases",
					"value": "AmazonDMSv20160101.DescribeFleetAdvisorDatabases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name=\"database-id\",Values=\"45\"</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Sets the maximum number of records returned in the response.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Databases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Fleet Advisor Lsa Analysis",
					"value": "AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Sets the maximum number of records returned in the response.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Fleet Advisor Schema Object Summary",
					"value": "AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Sets the maximum number of records returned in the response.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schema Object Summary"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeFleetAdvisorSchemas",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Fleet Advisor Schemas",
					"value": "AmazonDMSv20160101.DescribeFleetAdvisorSchemas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "Sets the maximum number of records returned in the response.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Advisor Schemas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeOrderableReplicationInstances",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Orderable Replication Instances",
					"value": "AmazonDMSv20160101.DescribeOrderableReplicationInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Orderable Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribePendingMaintenanceActions",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Pending Maintenance Actions",
					"value": "AmazonDMSv20160101.DescribePendingMaintenanceActions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p/>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pending Maintenance Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeRecommendationLimitations",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Recommendation Limitations",
					"value": "AmazonDMSv20160101.DescribeRecommendationLimitations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "Filters applied to the limitations described in the form of key-value pairs.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendation Limitations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeRecommendations",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Recommendations",
					"value": "AmazonDMSv20160101.DescribeRecommendations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "Filters applied to the target engine recommendations described in the form of key-value pairs.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, Fleet Advisor includes a pagination token in the response so that you can retrieve the remaining results.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "<p>Specifies the unique pagination token that makes it possible to display the next page of results. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.</p> <p>If <code>NextToken</code> is returned by a previous response, there are more results available. The value of <code>NextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.</p>",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Recommendations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Refresh Schemas Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeRefreshSchemasStatus",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Refresh Schemas Status",
					"value": "AmazonDMSv20160101.DescribeRefreshSchemasStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Refresh Schemas Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Refresh Schemas Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Refresh Schemas Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Instance Task Logs",
					"value": "AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instance Task Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationInstances",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Instances",
					"value": "AmazonDMSv20160101.DescribeReplicationInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationSubnetGroups",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Subnet Groups",
					"value": "AmazonDMSv20160101.DescribeReplicationSubnetGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Subnet Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Task Assessment Results",
					"value": "AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Results"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Task Assessment Runs",
					"value": "AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Assessment Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Task Individual Assessments",
					"value": "AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": "An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Task Individual Assessments"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeReplicationTasks",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Replication Tasks",
					"value": "AmazonDMSv20160101.DescribeReplicationTasks"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Without Settings",
			"name": "WithoutSettings",
			"type": "boolean",
			"default": true,
			"description": "An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).",
			"routing": {
				"send": {
					"property": "WithoutSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Replication Tasks"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeSchemas",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Schemas",
					"value": "AmazonDMSv20160101.DescribeSchemas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schemas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.DescribeTableStatistics",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Describe Table Statistics",
					"value": "AmazonDMSv20160101.DescribeTableStatistics"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication task.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"type": "number",
			"default": 0,
			"description": "<p> The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved. </p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 500.</p>",
			"routing": {
				"send": {
					"property": "MaxRecords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"type": "string",
			"default": "",
			"description": " An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>. ",
			"routing": {
				"send": {
					"property": "Marker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": "<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Table Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ImportCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ImportCertificate",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Import Certificate",
					"value": "AmazonDMSv20160101.ImportCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Identifier",
			"name": "CertificateIdentifier",
			"type": "string",
			"default": "",
			"description": "A customer-assigned name for the certificate. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
			"routing": {
				"send": {
					"property": "CertificateIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "Certificate Pem",
			"name": "CertificatePem",
			"type": "string",
			"default": "",
			"description": "The contents of a <code>.pem</code> file, which contains an X.509 certificate.",
			"routing": {
				"send": {
					"property": "CertificatePem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "Certificate Wallet",
			"name": "CertificateWallet",
			"type": "string",
			"default": "",
			"description": "<p>The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a <code>.sso</code> file using the <code>fileb://</code> prefix. You can't provide the certificate inline.</p> <p>Example: <code>filebase64(\"${path.root}/rds-ca-2019-root.sso\")</code> </p>",
			"routing": {
				"send": {
					"property": "CertificateWallet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"ResourceArn\": {}\n  }\n]",
			"description": "The tags associated with the certificate.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 List Tags For Resource",
					"value": "AmazonDMSv20160101.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags for. This returns a list of keys (names of tags) created for the resource and their associated tag values.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn List",
			"name": "ResourceArnList",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of ARNs that identify multiple DMS resources that you want to list tags for. This returns a list of keys (tag names) and their associated tag values. It also returns each tag's associated <code>ResourceArn</code> value, which is the ARN of the resource for which each listed tag is created. ",
			"routing": {
				"send": {
					"property": "ResourceArnList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ModifyEndpoint",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Modify Endpoint",
					"value": "AmazonDMSv20160101.ModifyEndpoint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Identifier",
			"name": "EndpointIdentifier",
			"type": "string",
			"default": "",
			"description": "The database endpoint identifier. Identifiers must begin with a letter and must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive hyphens.",
			"routing": {
				"send": {
					"property": "EndpointIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Type",
			"name": "EndpointType",
			"type": "options",
			"default": "source",
			"description": "The type of endpoint. Valid values are <code>source</code> and <code>target</code>.",
			"options": [
				{
					"name": "Source",
					"value": "source"
				},
				{
					"name": "Target",
					"value": "target"
				}
			],
			"routing": {
				"send": {
					"property": "EndpointType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Engine Name",
			"name": "EngineName",
			"type": "string",
			"default": "",
			"description": "The database engine name. Valid values, depending on the EndpointType, include <code>\"mysql\"</code>, <code>\"oracle\"</code>, <code>\"postgres\"</code>, <code>\"mariadb\"</code>, <code>\"aurora\"</code>, <code>\"aurora-postgresql\"</code>, <code>\"redshift\"</code>, <code>\"s3\"</code>, <code>\"db2\"</code>, <code>\"db2-zos\"</code>, <code>\"azuredb\"</code>, <code>\"sybase\"</code>, <code>\"dynamodb\"</code>, <code>\"mongodb\"</code>, <code>\"kinesis\"</code>, <code>\"kafka\"</code>, <code>\"elasticsearch\"</code>, <code>\"documentdb\"</code>, <code>\"sqlserver\"</code>, <code>\"neptune\"</code>, and <code>\"babelfish\"</code>.",
			"routing": {
				"send": {
					"property": "EngineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name to be used to login to the endpoint database.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password to be used to login to the endpoint database.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Server Name",
			"name": "ServerName",
			"type": "string",
			"default": "",
			"description": "The name of the server where the endpoint database resides.",
			"routing": {
				"send": {
					"property": "ServerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "Port",
			"type": "number",
			"default": 0,
			"description": "The port used by the endpoint database.",
			"routing": {
				"send": {
					"property": "Port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "DatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the endpoint database. For a MySQL source or target endpoint, do not specify DatabaseName.",
			"routing": {
				"send": {
					"property": "DatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Extra Connection Attributes",
			"name": "ExtraConnectionAttributes",
			"type": "string",
			"default": "",
			"description": "Additional attributes associated with the connection. To reset this parameter, pass the empty string (\"\") as an argument.",
			"routing": {
				"send": {
					"property": "ExtraConnectionAttributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Certificate Arn",
			"name": "CertificateArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the certificate used for SSL connection.",
			"routing": {
				"send": {
					"property": "CertificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "SSL Mode",
			"name": "SslMode",
			"type": "options",
			"default": "none",
			"description": "The SSL mode used to connect to the endpoint. The default value is <code>none</code>.",
			"options": [
				{
					"name": "None",
					"value": "none"
				},
				{
					"name": "Require",
					"value": "require"
				},
				{
					"name": "Verify Ca",
					"value": "verify-ca"
				},
				{
					"name": "Verify Full",
					"value": "verify-full"
				}
			],
			"routing": {
				"send": {
					"property": "SslMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Service Access Role Arn",
			"name": "ServiceAccessRoleArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The role must allow the <code>iam:PassRole</code> action.",
			"routing": {
				"send": {
					"property": "ServiceAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "External Table Definition",
			"name": "ExternalTableDefinition",
			"type": "string",
			"default": "",
			"description": "The external table definition.",
			"routing": {
				"send": {
					"property": "ExternalTableDefinition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Dynamo DB Settings",
			"name": "DynamoDbSettings",
			"type": "json",
			"default": "{}",
			"description": "Settings in JSON format for the target Amazon DynamoDB endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.DynamoDB.html#CHAP_Target.DynamoDB.ObjectMapping\">Using Object Mapping to Migrate Data to DynamoDB</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "DynamoDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "S 3 Settings",
			"name": "S3Settings",
			"type": "json",
			"default": "{\n  \"ExternalTableDefinition\": {},\n  \"CsvRowDelimiter\": {},\n  \"CsvDelimiter\": {},\n  \"BucketFolder\": {},\n  \"BucketName\": {},\n  \"CompressionType\": {},\n  \"EncryptionMode\": {},\n  \"ServerSideEncryptionKmsKeyId\": {},\n  \"DataFormat\": {},\n  \"EncodingType\": {},\n  \"DictPageSizeLimit\": {},\n  \"RowGroupLength\": {},\n  \"DataPageSize\": {},\n  \"ParquetVersion\": {},\n  \"EnableStatistics\": {},\n  \"IncludeOpForFullLoad\": {},\n  \"CdcInsertsOnly\": {},\n  \"TimestampColumnName\": {},\n  \"ParquetTimestampInMillisecond\": {},\n  \"CdcInsertsAndUpdates\": {},\n  \"DatePartitionEnabled\": {},\n  \"DatePartitionSequence\": {},\n  \"DatePartitionDelimiter\": {},\n  \"UseCsvNoSupValue\": {},\n  \"CsvNoSupValue\": {},\n  \"PreserveTransactions\": {},\n  \"CdcPath\": {},\n  \"UseTaskStartTimeForFullLoadTimestamp\": {},\n  \"CannedAclForObjects\": {},\n  \"AddColumnName\": {},\n  \"CdcMaxBatchInterval\": {},\n  \"CdcMinFileSize\": {},\n  \"CsvNullValue\": {},\n  \"IgnoreHeaderRows\": {},\n  \"MaxFileSize\": {},\n  \"Rfc4180\": {},\n  \"DatePartitionTimezone\": {},\n  \"AddTrailingPaddingCharacter\": {},\n  \"ExpectedBucketOwner\": {},\n  \"GlueCatalogGeneration\": {}\n}",
			"description": "Settings in JSON format for the target Amazon S3 endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html#CHAP_Target.S3.Configuring\">Extra Connection Attributes When Using Amazon S3 as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "S3Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Dms Transfer Settings",
			"name": "DmsTransferSettings",
			"type": "json",
			"default": "{\n  \"BucketName\": {}\n}",
			"description": "<p>The settings in JSON format for the DMS transfer type of source endpoint. </p> <p>Attributes include the following:</p> <ul> <li> <p>serviceAccessRoleArn - The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the <code>iam:PassRole</code> action.</p> </li> <li> <p>BucketName - The name of the S3 bucket to use.</p> </li> </ul> <p>Shorthand syntax for these settings is as follows: <code>ServiceAccessRoleArn=string ,BucketName=string</code> </p> <p>JSON syntax for these settings is as follows: <code>{ \"ServiceAccessRoleArn\": \"string\", \"BucketName\": \"string\"} </code> </p>",
			"routing": {
				"send": {
					"property": "DmsTransferSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Mongo DB Settings",
			"name": "MongoDbSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"ServerName\": {},\n  \"Port\": {},\n  \"DatabaseName\": {},\n  \"AuthType\": {},\n  \"AuthMechanism\": {},\n  \"NestingLevel\": {},\n  \"ExtractDocId\": {},\n  \"DocsToInvestigate\": {},\n  \"AuthSource\": {},\n  \"KmsKeyId\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source MongoDB endpoint. For more information about the available settings, see the configuration properties section in <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MongoDB.html#CHAP_Source.MongoDB.Configuration\">Endpoint configuration settings when using MongoDB as a source for Database Migration Service</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MongoDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Kinesis Settings",
			"name": "KinesisSettings",
			"type": "json",
			"default": "{\n  \"MessageFormat\": {},\n  \"ServiceAccessRoleArn\": {},\n  \"IncludeTransactionDetails\": {},\n  \"IncludePartitionValue\": {},\n  \"PartitionIncludeSchemaTable\": {},\n  \"IncludeTableAlterOperations\": {},\n  \"IncludeControlDetails\": {},\n  \"IncludeNullAndEmpty\": {},\n  \"NoHexPrefix\": {}\n}",
			"description": "Settings in JSON format for the target endpoint for Amazon Kinesis Data Streams. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kinesis.html#CHAP_Target.Kinesis.ObjectMapping\">Using object mapping to migrate data to a Kinesis data stream</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "KinesisSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Kafka Settings",
			"name": "KafkaSettings",
			"type": "json",
			"default": "{\n  \"Topic\": {},\n  \"MessageFormat\": {},\n  \"IncludeTransactionDetails\": {},\n  \"IncludePartitionValue\": {},\n  \"PartitionIncludeSchemaTable\": {},\n  \"IncludeTableAlterOperations\": {},\n  \"IncludeControlDetails\": {},\n  \"MessageMaxBytes\": {},\n  \"IncludeNullAndEmpty\": {},\n  \"SecurityProtocol\": {},\n  \"SslClientCertificateArn\": {},\n  \"SslClientKeyArn\": {},\n  \"SslClientKeyPassword\": {},\n  \"SslCaCertificateArn\": {},\n  \"SaslUsername\": {},\n  \"SaslPassword\": {},\n  \"NoHexPrefix\": {},\n  \"SaslMechanism\": {}\n}",
			"description": "Settings in JSON format for the target Apache Kafka endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Kafka.html#CHAP_Target.Kafka.ObjectMapping\">Using object mapping to migrate data to a Kafka topic</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "KafkaSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Settings",
			"name": "ElasticsearchSettings",
			"type": "json",
			"default": "{\n  \"EndpointUri\": {},\n  \"FullLoadErrorPercentage\": {},\n  \"ErrorRetryDuration\": {},\n  \"UseNewMappingType\": {}\n}",
			"description": "Settings in JSON format for the target OpenSearch endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Elasticsearch.html#CHAP_Target.Elasticsearch.Configuration\">Extra Connection Attributes When Using OpenSearch as a Target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "ElasticsearchSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Neptune Settings",
			"name": "NeptuneSettings",
			"type": "json",
			"default": "{\n  \"S3BucketName\": {},\n  \"S3BucketFolder\": {},\n  \"ErrorRetryDuration\": {},\n  \"MaxFileSize\": {},\n  \"MaxRetryCount\": {},\n  \"IamAuthEnabled\": {}\n}",
			"description": "Settings in JSON format for the target Amazon Neptune endpoint. For more information about the available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html#CHAP_Target.Neptune.EndpointSettings\">Specifying graph-mapping rules using Gremlin and R2RML for Amazon Neptune as a target</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "NeptuneSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Redshift Settings",
			"name": "RedshiftSettings",
			"type": "json",
			"default": "{\n  \"AfterConnectScript\": {},\n  \"BucketFolder\": {},\n  \"BucketName\": {},\n  \"CaseSensitiveNames\": {},\n  \"CompUpdate\": {},\n  \"ConnectionTimeout\": {},\n  \"DatabaseName\": {},\n  \"DateFormat\": {},\n  \"EmptyAsNull\": {},\n  \"EncryptionMode\": {},\n  \"ExplicitIds\": {},\n  \"FileTransferUploadStreams\": {},\n  \"LoadTimeout\": {},\n  \"MaxFileSize\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"RemoveQuotes\": {},\n  \"ReplaceInvalidChars\": {},\n  \"ReplaceChars\": {},\n  \"ServerName\": {},\n  \"ServiceAccessRoleArn\": {},\n  \"ServerSideEncryptionKmsKeyId\": {},\n  \"TimeFormat\": {},\n  \"TrimBlanks\": {},\n  \"TruncateColumns\": {},\n  \"Username\": {},\n  \"WriteBufferSize\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"MapBooleanAsBoolean\": {}\n}",
			"description": "Provides information that defines an Amazon Redshift endpoint.",
			"routing": {
				"send": {
					"property": "RedshiftSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Postgre SQL Settings",
			"name": "PostgreSQLSettings",
			"type": "json",
			"default": "{\n  \"CaptureDdls\": {},\n  \"MaxFileSize\": {},\n  \"DatabaseName\": {},\n  \"DdlArtifactsSchema\": {},\n  \"ExecuteTimeout\": {},\n  \"FailTasksOnLobTruncation\": {},\n  \"HeartbeatEnable\": {},\n  \"HeartbeatSchema\": {},\n  \"HeartbeatFrequency\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"SlotName\": {},\n  \"PluginName\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"MapBooleanAsBoolean\": {}\n}",
			"description": "Settings in JSON format for the source and target PostgreSQL endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib\">Extra connection attributes when using PostgreSQL as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.PostgreSQL.html#CHAP_Target.PostgreSQL.ConnectionAttrib\"> Extra connection attributes when using PostgreSQL as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "PostgreSQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "My SQL Settings",
			"name": "MySQLSettings",
			"type": "json",
			"default": "{\n  \"CleanSourceMetadataOnMismatch\": {},\n  \"DatabaseName\": {},\n  \"EventsPollInterval\": {},\n  \"TargetDbType\": {},\n  \"MaxFileSize\": {},\n  \"ParallelLoadThreads\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"ServerTimezone\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source and target MySQL endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html#CHAP_Source.MySQL.ConnectionAttrib\">Extra connection attributes when using MySQL as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.MySQL.html#CHAP_Target.MySQL.ConnectionAttrib\">Extra connection attributes when using a MySQL-compatible database as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MySQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Oracle Settings",
			"name": "OracleSettings",
			"type": "json",
			"default": "{\n  \"ArchivedLogDestId\": {},\n  \"AdditionalArchivedLogDestId\": {},\n  \"ExtraArchivedLogDestIds\": {},\n  \"AllowSelectNestedTables\": {},\n  \"ParallelAsmReadThreads\": {},\n  \"ReadAheadBlocks\": {},\n  \"AccessAlternateDirectly\": {},\n  \"UseAlternateFolderForOnline\": {},\n  \"OraclePathPrefix\": {},\n  \"UsePathPrefix\": {},\n  \"ReplacePathPrefix\": {},\n  \"EnableHomogenousTablespace\": {},\n  \"DirectPathNoLog\": {},\n  \"ArchivedLogsOnly\": {},\n  \"AsmPassword\": {},\n  \"AsmServer\": {},\n  \"AsmUser\": {},\n  \"CharLengthSemantics\": {},\n  \"DatabaseName\": {},\n  \"DirectPathParallelLoad\": {},\n  \"FailTasksOnLobTruncation\": {},\n  \"NumberDatatypeScale\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ReadTableSpaceName\": {},\n  \"RetryInterval\": {},\n  \"SecurityDbEncryption\": {},\n  \"SecurityDbEncryptionName\": {},\n  \"ServerName\": {},\n  \"SpatialDataOptionToGeoJsonFunctionName\": {},\n  \"StandbyDelayTime\": {},\n  \"Username\": {},\n  \"UseBFile\": {},\n  \"UseDirectPathFullLoad\": {},\n  \"UseLogminerReader\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"SecretsManagerOracleAsmAccessRoleArn\": {},\n  \"SecretsManagerOracleAsmSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"ConvertTimestampWithZoneToUTC\": {}\n}",
			"description": "Settings in JSON format for the source and target Oracle endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.Oracle.html#CHAP_Source.Oracle.ConnectionAttrib\">Extra connection attributes when using Oracle as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Oracle.html#CHAP_Target.Oracle.ConnectionAttrib\"> Extra connection attributes when using Oracle as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "OracleSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Sybase Settings",
			"name": "SybaseSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source and target SAP ASE endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SAP.html#CHAP_Source.SAP.ConnectionAttrib\">Extra connection attributes when using SAP ASE as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SAP.html#CHAP_Target.SAP.ConnectionAttrib\">Extra connection attributes when using SAP ASE as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "SybaseSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Microsoft SQL Server Settings",
			"name": "MicrosoftSQLServerSettings",
			"type": "json",
			"default": "{\n  \"BcpPacketSize\": {},\n  \"DatabaseName\": {},\n  \"ControlTablesFileGroup\": {},\n  \"Password\": {},\n  \"QuerySingleAlwaysOnNode\": {},\n  \"ReadBackupOnly\": {},\n  \"SafeguardPolicy\": {},\n  \"ServerName\": {},\n  \"Username\": {},\n  \"UseBcpFullLoad\": {},\n  \"UseThirdPartyBackupDevice\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {},\n  \"TrimSpaceInChar\": {},\n  \"TlogAccessMode\": {},\n  \"ForceLobLookup\": {}\n}",
			"description": "Settings in JSON format for the source and target Microsoft SQL Server endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.SQLServer.html#CHAP_Source.SQLServer.ConnectionAttrib\">Extra connection attributes when using SQL Server as a source for DMS</a> and <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.SQLServer.html#CHAP_Target.SQLServer.ConnectionAttrib\"> Extra connection attributes when using SQL Server as a target for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "MicrosoftSQLServerSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "IBM DB 2 Settings",
			"name": "IBMDb2Settings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"SetDataCaptureChanges\": {},\n  \"CurrentLsn\": {},\n  \"MaxKBytesPerRead\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source IBM Db2 LUW endpoint. For information about other available settings, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2.html#CHAP_Source.DB2.ConnectionAttrib\">Extra connection attributes when using Db2 LUW as a source for DMS</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "IBMDb2Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Doc DB Settings",
			"name": "DocDbSettings",
			"type": "json",
			"default": "{\n  \"Password\": {},\n  \"ServerName\": {},\n  \"Port\": {},\n  \"DatabaseName\": {},\n  \"NestingLevel\": {},\n  \"ExtractDocId\": {},\n  \"DocsToInvestigate\": {},\n  \"KmsKeyId\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source DocumentDB endpoint. For more information about the available settings, see the configuration properties section in <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DocumentDB.html\"> Using DocumentDB as a Target for Database Migration Service </a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "DocDbSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Redis Settings",
			"name": "RedisSettings",
			"type": "json",
			"default": "{\n  \"Port\": {},\n  \"SslSecurityProtocol\": {},\n  \"AuthType\": {},\n  \"AuthUserName\": {},\n  \"AuthPassword\": {},\n  \"SslCaCertificateArn\": {}\n}",
			"description": "Settings in JSON format for the Redis target endpoint.",
			"routing": {
				"send": {
					"property": "RedisSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Exact Settings",
			"name": "ExactSettings",
			"type": "boolean",
			"default": true,
			"description": "<p>If this attribute is Y, the current call to <code>ModifyEndpoint</code> replaces all existing endpoint settings with the exact settings that you specify in this call. If this attribute is N, the current call to <code>ModifyEndpoint</code> does two things: </p> <ul> <li> <p>It replaces any endpoint settings that already exist with new values, for settings with the same names.</p> </li> <li> <p>It creates new endpoint settings that you specify in the call, for settings with different names. </p> </li> </ul> <p>For example, if you call <code>create-endpoint ... --endpoint-settings '{\"a\":1}' ...</code>, the endpoint has the following endpoint settings: <code>'{\"a\":1}'</code>. If you then call <code>modify-endpoint ... --endpoint-settings '{\"b\":2}' ...</code> for the same endpoint, the endpoint has the following settings: <code>'{\"a\":1,\"b\":2}'</code>. </p> <p>However, suppose that you follow this with a call to <code>modify-endpoint ... --endpoint-settings '{\"b\":2}' --exact-settings ...</code> for that same endpoint again. Then the endpoint has the following settings: <code>'{\"b\":2}'</code>. All existing settings are replaced with the exact settings that you specify. </p>",
			"routing": {
				"send": {
					"property": "ExactSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GCP My SQL Settings",
			"name": "GcpMySQLSettings",
			"type": "json",
			"default": "{\n  \"CleanSourceMetadataOnMismatch\": {},\n  \"DatabaseName\": {},\n  \"EventsPollInterval\": {},\n  \"TargetDbType\": {},\n  \"MaxFileSize\": {},\n  \"ParallelLoadThreads\": {},\n  \"Password\": {},\n  \"Port\": {},\n  \"ServerName\": {},\n  \"ServerTimezone\": {},\n  \"Username\": {},\n  \"SecretsManagerAccessRoleArn\": {},\n  \"SecretsManagerSecretId\": {}\n}",
			"description": "Settings in JSON format for the source GCP MySQL endpoint.",
			"routing": {
				"send": {
					"property": "GcpMySQLSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ModifyEventSubscription",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Modify Event Subscription",
					"value": "AmazonDMSv20160101.ModifyEventSubscription"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subscription Name",
			"name": "SubscriptionName",
			"type": "string",
			"default": "",
			"description": "The name of the DMS event notification subscription to be modified.",
			"routing": {
				"send": {
					"property": "SubscriptionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Sns Topic Arn",
			"name": "SnsTopicArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.",
			"routing": {
				"send": {
					"property": "SnsTopicArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"type": "string",
			"default": "",
			"description": "<p> The type of DMS resource that generates the events you want to subscribe to. </p> <p>Valid values: replication-instance | replication-task</p>",
			"routing": {
				"send": {
					"property": "SourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Event Categories",
			"name": "EventCategories",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " A list of event categories for a source type that you want to subscribe to. Use the <code>DescribeEventCategories</code> action to see a list of event categories. ",
			"routing": {
				"send": {
					"property": "EventCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "Enabled",
			"type": "boolean",
			"default": true,
			"description": " A Boolean value; set to <b>true</b> to activate the subscription. ",
			"routing": {
				"send": {
					"property": "Enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Event Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ModifyReplicationInstance",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Modify Replication Instance",
					"value": "AmazonDMSv20160101.ModifyReplicationInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Allocated Storage",
			"name": "AllocatedStorage",
			"type": "number",
			"default": 0,
			"description": "The amount of storage (in gigabytes) to be allocated for the replication instance.",
			"routing": {
				"send": {
					"property": "AllocatedStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Apply Immediately",
			"name": "ApplyImmediately",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether the changes should be applied immediately or during the next maintenance window.",
			"routing": {
				"send": {
					"property": "ApplyImmediately",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Replication Instance Class",
			"name": "ReplicationInstanceClass",
			"type": "string",
			"default": "",
			"description": "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. For example to specify the instance class dms.c4.large, set this parameter to <code>\"dms.c4.large\"</code>.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth\"> Selecting the right DMS replication instance for your migration</a>. </p>",
			"routing": {
				"send": {
					"property": "ReplicationInstanceClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Vpc Security Group Ids",
			"name": "VpcSecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " Specifies the VPC security group to be used with the replication instance. The VPC security group must work with the VPC containing the replication instance. ",
			"routing": {
				"send": {
					"property": "VpcSecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "PreferredMaintenanceWindow",
			"type": "string",
			"default": "",
			"description": "<p>The weekly time range (in UTC) during which system maintenance can occur, which might result in an outage. Changing this parameter does not result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If moving this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>Default: Uses existing setting</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes</p>",
			"routing": {
				"send": {
					"property": "PreferredMaintenanceWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Multi AZ",
			"name": "MultiAZ",
			"type": "boolean",
			"default": true,
			"description": " Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. ",
			"routing": {
				"send": {
					"property": "MultiAZ",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Engine Version",
			"name": "EngineVersion",
			"type": "string",
			"default": "",
			"description": "<p>The engine version number of the replication instance.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>",
			"routing": {
				"send": {
					"property": "EngineVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Allow Major Version Upgrade",
			"name": "AllowMajorVersionUpgrade",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates that major version upgrades are allowed. Changing this parameter does not result in an outage, and the change is asynchronously applied as soon as possible.</p> <p>This parameter must be set to <code>true</code> when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the replication instance's current version.</p>",
			"routing": {
				"send": {
					"property": "AllowMajorVersionUpgrade",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Auto Minor Version Upgrade",
			"name": "AutoMinorVersionUpgrade",
			"type": "boolean",
			"default": true,
			"description": "<p>A value that indicates that minor version upgrades are applied automatically to the replication instance during the maintenance window. Changing this parameter doesn't result in an outage, except in the case described following. The change is asynchronously applied as soon as possible. </p> <p>An outage does result if these factors apply: </p> <ul> <li> <p>This parameter is set to <code>true</code> during the maintenance window.</p> </li> <li> <p>A newer minor version is available. </p> </li> <li> <p>DMS has enabled automatic patching for the given engine version. </p> </li> </ul> <p>When <code>AutoMinorVersionUpgrade</code> is enabled, DMS uses the current default engine version when you modify a replication instance. For example, if you set <code>EngineVersion</code> to a lower version number than the current default version, DMS uses the default version.</p> <p>If <code>AutoMinorVersionUpgrade</code> <i>isn’t</i> enabled when you modify a replication instance, DMS uses the engine version specified by the <code>EngineVersion</code> parameter.</p>",
			"routing": {
				"send": {
					"property": "AutoMinorVersionUpgrade",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Replication Instance Identifier",
			"name": "ReplicationInstanceIdentifier",
			"type": "string",
			"default": "",
			"description": "The replication instance identifier. This parameter is stored as a lowercase string.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Network Type",
			"name": "NetworkType",
			"type": "string",
			"default": "",
			"description": "The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.",
			"routing": {
				"send": {
					"property": "NetworkType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ModifyReplicationSubnetGroup",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Modify Replication Subnet Group",
					"value": "AmazonDMSv20160101.ModifyReplicationSubnetGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Subnet Group Identifier",
			"name": "ReplicationSubnetGroupIdentifier",
			"type": "string",
			"default": "",
			"description": "The name of the replication instance subnet group.",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Replication Subnet Group Description",
			"name": "ReplicationSubnetGroupDescription",
			"type": "string",
			"default": "",
			"description": "A description for the replication instance subnet group.",
			"routing": {
				"send": {
					"property": "ReplicationSubnetGroupDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subnet Ids",
			"name": "SubnetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of subnet IDs.",
			"routing": {
				"send": {
					"property": "SubnetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Subnet Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ModifyReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Modify Replication Task",
					"value": "AmazonDMSv20160101.ModifyReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication task.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Replication Task Identifier",
			"name": "ReplicationTaskIdentifier",
			"type": "string",
			"default": "",
			"description": "<p>The replication task identifier.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ReplicationTaskIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Migration Type",
			"name": "MigrationType",
			"type": "options",
			"default": "full-load",
			"description": "The migration type. Valid values: <code>full-load</code> | <code>cdc</code> | <code>full-load-and-cdc</code> ",
			"options": [
				{
					"name": "Full Load",
					"value": "full-load"
				},
				{
					"name": "Cdc",
					"value": "cdc"
				},
				{
					"name": "Full Load And Cdc",
					"value": "full-load-and-cdc"
				}
			],
			"routing": {
				"send": {
					"property": "MigrationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Table Mappings",
			"name": "TableMappings",
			"type": "string",
			"default": "",
			"description": "When using the CLI or boto3, provide the path of the JSON file that contains the table mappings. Precede the path with <code>file://</code>. For example, <code>--table-mappings file://mappingfile.json</code>. When working with the DMS API, provide the JSON as the parameter value. ",
			"routing": {
				"send": {
					"property": "TableMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Replication Task Settings",
			"name": "ReplicationTaskSettings",
			"type": "string",
			"default": "",
			"description": "JSON file that contains settings for the task, such as task metadata settings.",
			"routing": {
				"send": {
					"property": "ReplicationTaskSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Time",
			"name": "CdcStartTime",
			"type": "string",
			"default": "",
			"description": "<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>",
			"routing": {
				"send": {
					"property": "CdcStartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Position",
			"name": "CdcStartPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position \"checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93\"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib\">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>",
			"routing": {
				"send": {
					"property": "CdcStartPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Stop Position",
			"name": "CdcStopPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>",
			"routing": {
				"send": {
					"property": "CdcStopPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Task Data",
			"name": "TaskData",
			"type": "string",
			"default": "",
			"description": "Supplemental information that the task requires to migrate the data for certain source and target endpoints. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.TaskData.html\">Specifying Supplemental Data for Task Settings</a> in the <i>Database Migration Service User Guide.</i> ",
			"routing": {
				"send": {
					"property": "TaskData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Modify Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Move Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.MoveReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Move Replication Task",
					"value": "AmazonDMSv20160101.MoveReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Move Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the task that you want to move.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Move Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Replication Instance Arn",
			"name": "TargetReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the replication instance where you want to move the task to.",
			"routing": {
				"send": {
					"property": "TargetReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Move Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Move Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.RebootReplicationInstance",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Reboot Replication Instance",
					"value": "AmazonDMSv20160101.RebootReplicationInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Force Failover",
			"name": "ForceFailover",
			"type": "boolean",
			"default": true,
			"description": "If this parameter is <code>true</code>, the reboot is conducted through a Multi-AZ failover. If the instance isn't configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
			"routing": {
				"send": {
					"property": "ForceFailover",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Force Planned Failover",
			"name": "ForcePlannedFailover",
			"type": "boolean",
			"default": true,
			"description": "If this parameter is <code>true</code>, the reboot is conducted through a planned Multi-AZ failover where resources are released and cleaned up prior to conducting the failover. If the instance isn''t configured for Multi-AZ, then you can't specify <code>true</code>. ( <code>--force-planned-failover</code> and <code>--force-failover</code> can't both be set to <code>true</code>.)",
			"routing": {
				"send": {
					"property": "ForcePlannedFailover",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Replication Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Schemas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.RefreshSchemas",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Refresh Schemas",
					"value": "AmazonDMSv20160101.RefreshSchemas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Schemas"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Schemas"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Schemas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Refresh Schemas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.ReloadTables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.ReloadTables",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Reload Tables",
					"value": "AmazonDMSv20160101.ReloadTables"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication task. ",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tables To Reload",
			"name": "TablesToReload",
			"type": "json",
			"default": "[\n  {\n    \"TableName\": {}\n  }\n]",
			"description": "The name and schema of the table to be reloaded. ",
			"routing": {
				"send": {
					"property": "TablesToReload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"displayName": "Reload Option",
			"name": "ReloadOption",
			"type": "options",
			"default": "data-reload",
			"description": "<p>Options for reload. Specify <code>data-reload</code> to reload the data and re-validate it if validation is enabled. Specify <code>validate-only</code> to re-validate the table. This option applies only when validation is enabled for the task. </p> <p>Valid values: data-reload, validate-only</p> <p>Default value is data-reload.</p>",
			"options": [
				{
					"name": "Data Reload",
					"value": "data-reload"
				},
				{
					"name": "Validate Only",
					"value": "validate-only"
				}
			],
			"routing": {
				"send": {
					"property": "ReloadOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reload Tables"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.RemoveTagsFromResource",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Remove Tags From Resource",
					"value": "AmazonDMSv20160101.RemoveTagsFromResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon Resource Name (ARN).",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag key (name) of the tag to be removed.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Run Fleet Advisor Lsa Analysis",
					"value": "AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Fleet Advisor Lsa Analysis"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.StartRecommendations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.StartRecommendations",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Start Recommendations",
					"value": "AmazonDMSv20160101.StartRecommendations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Recommendations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Database ID",
			"name": "DatabaseId",
			"type": "string",
			"default": "",
			"description": "The identifier of the source database to analyze and provide recommendations for.",
			"routing": {
				"send": {
					"property": "DatabaseId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Recommendations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Settings",
			"name": "Settings",
			"type": "json",
			"default": "{\n  \"WorkloadType\": {}\n}",
			"description": "The settings in JSON format that Fleet Advisor uses to determine target engine recommendations. These parameters include target instance sizing and availability and durability settings. For target instance sizing, Fleet Advisor supports the following two options: total capacity and resource utilization. For availability and durability, Fleet Advisor supports the following two options: production (Multi-AZ deployments) and Dev/Test (Single-AZ deployments).",
			"routing": {
				"send": {
					"property": "Settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Recommendations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.StartReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Start Replication Task",
					"value": "AmazonDMSv20160101.StartReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication task to be started.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Replication Task Type",
			"name": "StartReplicationTaskType",
			"type": "options",
			"default": "start-replication",
			"description": "<p>The type of replication task to start.</p> <p>When the migration type is <code>full-load</code> or <code>full-load-and-cdc</code>, the only valid value for the first run of the task is <code>start-replication</code>. This option will start the migration.</p> <p>You can also use <a>ReloadTables</a> to reload specific tables that failed during migration instead of restarting the task.</p> <p>The <code>resume-processing</code> option isn't applicable for a full-load task, because you can't resume partially loaded tables during the full load phase.</p> <p>For a <code>full-load-and-cdc</code> task, DMS migrates table data, and then applies data changes that occur on the source. To load all the tables again, and start capturing source changes, use <code>reload-target</code>. Otherwise use <code>resume-processing</code>, to replicate the changes from the last stop position.</p>",
			"options": [
				{
					"name": "Start Replication",
					"value": "start-replication"
				},
				{
					"name": "Resume Processing",
					"value": "resume-processing"
				},
				{
					"name": "Reload Target",
					"value": "reload-target"
				}
			],
			"routing": {
				"send": {
					"property": "StartReplicationTaskType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Time",
			"name": "CdcStartTime",
			"type": "string",
			"default": "",
			"description": "<p>Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or CdcStartPosition to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p>Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”</p>",
			"routing": {
				"send": {
					"property": "CdcStartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Start Position",
			"name": "CdcStartPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to start. Use either CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying both values results in an error.</p> <p> The value can be in date, checkpoint, or LSN/SCN format.</p> <p>Date Example: --cdc-start-position “2018-03-08T12:12:12”</p> <p>Checkpoint Example: --cdc-start-position \"checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93\"</p> <p>LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”</p> <note> <p>When you use this task setting with a source PostgreSQL database, a logical replication slot should already be created and associated with the source endpoint. You can verify this by setting the <code>slotName</code> extra connection attribute to the name of this logical replication slot. For more information, see <a href=\"https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html#CHAP_Source.PostgreSQL.ConnectionAttrib\">Extra Connection Attributes When Using PostgreSQL as a Source for DMS</a>.</p> </note>",
			"routing": {
				"send": {
					"property": "CdcStartPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Cdc Stop Position",
			"name": "CdcStopPosition",
			"type": "string",
			"default": "",
			"description": "<p>Indicates when you want a change data capture (CDC) operation to stop. The value can be either server time or commit time.</p> <p>Server time example: --cdc-stop-position “server_time:2018-02-09T12:12:12”</p> <p>Commit time example: --cdc-stop-position “commit_time: 2018-02-09T12:12:12“</p>",
			"routing": {
				"send": {
					"property": "CdcStopPosition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.StartReplicationTaskAssessment",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Start Replication Task Assessment",
					"value": "AmazonDMSv20160101.StartReplicationTaskAssessment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name (ARN) of the replication task. ",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.StartReplicationTaskAssessmentRun",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Start Replication Task Assessment Run",
					"value": "AmazonDMSv20160101.StartReplicationTaskAssessmentRun"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "Amazon Resource Name (ARN) of the migration task associated with the premigration assessment run that you want to start.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Access Role Arn",
			"name": "ServiceAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "ARN of the service role needed to start the assessment run. The role must allow the <code>iam:PassRole</code> action.",
			"routing": {
				"send": {
					"property": "ServiceAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Result Location Bucket",
			"name": "ResultLocationBucket",
			"type": "string",
			"default": "",
			"description": "Amazon S3 bucket where you want DMS to store the results of this assessment run.",
			"routing": {
				"send": {
					"property": "ResultLocationBucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Result Location Folder",
			"name": "ResultLocationFolder",
			"type": "string",
			"default": "",
			"description": "Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment run.",
			"routing": {
				"send": {
					"property": "ResultLocationFolder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Result Encryption Mode",
			"name": "ResultEncryptionMode",
			"type": "string",
			"default": "",
			"description": "<p>Encryption mode that you can specify to encrypt the results of this assessment run. If you don't specify this request parameter, DMS stores the assessment run results without encryption. You can specify one of the options following:</p> <ul> <li> <p> <code>\"SSE_S3\"</code> – The server-side encryption provided as a default by Amazon S3.</p> </li> <li> <p> <code>\"SSE_KMS\"</code> – Key Management Service (KMS) encryption. This encryption can use either a custom KMS encryption key that you specify or the default KMS encryption key that DMS provides.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ResultEncryptionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Result Kms Key Arn",
			"name": "ResultKmsKeyArn",
			"type": "string",
			"default": "",
			"description": "ARN of a custom KMS encryption key that you specify when you set <code>ResultEncryptionMode</code> to <code>\"SSE_KMS</code>\".",
			"routing": {
				"send": {
					"property": "ResultKmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Assessment Run Name",
			"name": "AssessmentRunName",
			"type": "string",
			"default": "",
			"description": "Unique name to identify the assessment run.",
			"routing": {
				"send": {
					"property": "AssessmentRunName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Include Only",
			"name": "IncludeOnly",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Space-separated list of names for specific individual assessments that you want to include. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>IncludeOnly</code> if you also set a value for <code>Exclude</code> in the API operation. </p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
			"routing": {
				"send": {
					"property": "IncludeOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Exclude",
			"name": "Exclude",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Space-separated list of names for specific individual assessments that you want to exclude. These names come from the default list of individual assessments that DMS supports for the associated migration task. This task is specified by <code>ReplicationTaskArn</code>.</p> <note> <p>You can't set a value for <code>Exclude</code> if you also set a value for <code>IncludeOnly</code> in the API operation.</p> <p>To identify the names of the default individual assessments that DMS supports for the associated migration task, run the <code>DescribeApplicableIndividualAssessments</code> operation using its own <code>ReplicationTaskArn</code> request parameter.</p> </note>",
			"routing": {
				"send": {
					"property": "Exclude",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Replication Task Assessment Run"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Replication Task"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.StopReplicationTask",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Stop Replication Task",
					"value": "AmazonDMSv20160101.StopReplicationTask"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Replication Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Task Arn",
			"name": "ReplicationTaskArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name(ARN) of the replication task to be stopped.",
			"routing": {
				"send": {
					"property": "ReplicationTaskArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Replication Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Replication Task"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.TestConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.TestConnection",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Test Connection",
					"value": "AmazonDMSv20160101.TestConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replication Instance Arn",
			"name": "ReplicationInstanceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the replication instance.",
			"routing": {
				"send": {
					"property": "ReplicationInstanceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Endpoint Arn",
			"name": "EndpointArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.",
			"routing": {
				"send": {
					"property": "EndpointArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subscriptions To Event Bridge"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AmazonDMSv20160101.UpdateSubscriptionsToEventBridge",
			"type": "options",
			"options": [
				{
					"name": "Amazon DM Sv 20160101 Update Subscriptions To Event Bridge",
					"value": "AmazonDMSv20160101.UpdateSubscriptionsToEventBridge"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subscriptions To Event Bridge"
					]
				}
			}
		},
		{
			"displayName": "Force Move",
			"name": "ForceMove",
			"type": "boolean",
			"default": true,
			"description": "When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no matter what your replication instance version is. If not set or set to false, this operation runs only when all your replication instances are from DMS version 3.4.6 or higher. ",
			"routing": {
				"send": {
					"property": "ForceMove",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subscriptions To Event Bridge"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Subscriptions To Event Bridge"
					]
				}
			}
		},
];
