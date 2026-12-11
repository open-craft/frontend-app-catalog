import { camelCaseObject } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { getConfig } from '@edx/frontend-platform';

import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE_INDEX } from './constants';
import { getCourseListSearchUrl } from './urls';
import { addFiltersToFormData } from './utils';

import type { CourseListSearchResponse } from './types';

/**
 * Fetches course list search data from the API.
 * @async
 */
export const fetchCourseListSearch = async (params): Promise<CourseListSearchResponse> => {
  const {
    pageSize = DEFAULT_PAGE_SIZE,
    pageIndex = DEFAULT_PAGE_INDEX,
    filters = {},
    searchString = '',
  } = params;

  // Only respect sorting by start date if there is no search string.
  // With a search string, it should be sorted by relevance instead.
  const sortByStartDate: boolean = !searchString && getConfig().ENABLE_COURSE_SORTING_BY_START_DATE === true;

  const formData = new FormData();

  formData.append('page_size', String(pageSize));
  formData.append('page_index', String(pageIndex));
  formData.append('enable_course_sorting_by_start_date', String(sortByStartDate));

  if (searchString) {
    formData.append('search_string', searchString);
  }

  addFiltersToFormData(formData, filters);

  const { data } = await getAuthenticatedHttpClient()
    .post(getCourseListSearchUrl(), formData);

  return camelCaseObject(data);
};
