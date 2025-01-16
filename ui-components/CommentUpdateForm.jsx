/* eslint-disable */
"use client";
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getComment } from "./graphql/queries";
import { updateComment } from "./graphql/mutations";
const client = generateClient();
export default function CommentUpdateForm(props) {
  const {
    commentId: commentIdProp,
    comment: commentModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    commentId: "",
    post: "",
    content: "",
  };
  const [commentId, setCommentId] = React.useState(initialValues.commentId);
  const [post, setPost] = React.useState(initialValues.post);
  const [content, setContent] = React.useState(initialValues.content);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = commentRecord
      ? { ...initialValues, ...commentRecord }
      : initialValues;
    setCommentId(cleanValues.commentId);
    setPost(cleanValues.post);
    setContent(cleanValues.content);
    setErrors({});
  };
  const [commentRecord, setCommentRecord] = React.useState(commentModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = commentIdProp
        ? (
            await client.graphql({
              query: getComment.replaceAll("__typename", ""),
              variables: { commentId: commentIdProp },
            })
          )?.data?.getComment
        : commentModelProp;
      setCommentRecord(record);
    };
    queryData();
  }, [commentIdProp, commentModelProp]);
  React.useEffect(resetStateValues, [commentRecord]);
  const validations = {
    commentId: [{ type: "Required" }],
    post: [],
    content: [{ type: "Required" }],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          commentId,
          post: post ?? null,
          content,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: updateComment.replaceAll("__typename", ""),
            variables: {
              input: {
                commentId: commentRecord.commentId,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "CommentUpdateForm")}
      {...rest}
    >
      <TextField
        label="Comment id"
        isRequired={true}
        isReadOnly={true}
        value={commentId}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              commentId: value,
              post,
              content,
            };
            const result = onChange(modelFields);
            value = result?.commentId ?? value;
          }
          if (errors.commentId?.hasError) {
            runValidationTasks("commentId", value);
          }
          setCommentId(value);
        }}
        onBlur={() => runValidationTasks("commentId", commentId)}
        errorMessage={errors.commentId?.errorMessage}
        hasError={errors.commentId?.hasError}
        {...getOverrideProps(overrides, "commentId")}
      ></TextField>
      <TextField
        label="Post"
        isRequired={false}
        isReadOnly={false}
        value={post}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              commentId,
              post: value,
              content,
            };
            const result = onChange(modelFields);
            value = result?.post ?? value;
          }
          if (errors.post?.hasError) {
            runValidationTasks("post", value);
          }
          setPost(value);
        }}
        onBlur={() => runValidationTasks("post", post)}
        errorMessage={errors.post?.errorMessage}
        hasError={errors.post?.hasError}
        {...getOverrideProps(overrides, "post")}
      ></TextField>
      <TextField
        label="Content"
        isRequired={true}
        isReadOnly={false}
        value={content}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              commentId,
              post,
              content: value,
            };
            const result = onChange(modelFields);
            value = result?.content ?? value;
          }
          if (errors.content?.hasError) {
            runValidationTasks("content", value);
          }
          setContent(value);
        }}
        onBlur={() => runValidationTasks("content", content)}
        errorMessage={errors.content?.errorMessage}
        hasError={errors.content?.hasError}
        {...getOverrideProps(overrides, "content")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(commentIdProp || commentModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(commentIdProp || commentModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
