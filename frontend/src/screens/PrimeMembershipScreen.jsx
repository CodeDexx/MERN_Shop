import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import Message from '../components/Message';

import {
  useCreatePrimeMembershipMutation,
  useGetMyPrimeMembershipQuery,
  useUpdateMyPrimeMembershipMutation,
  useDeleteMyPrimeMembershipMutation,
} from '../slices/primeMembershipApiSlice';

const PrimeMembershipScreen = () => {
  const [requestMessage, setRequestMessage] = useState('');

  const {
    data: membership,
    isLoading,
    error,
    refetch,
  } = useGetMyPrimeMembershipQuery();

  const [createMembership, { isLoading: creating }] =
    useCreatePrimeMembershipMutation();

  const [updateMembership, { isLoading: updating }] =
    useUpdateMyPrimeMembershipMutation();

  const [deleteMembership, { isLoading: deleting }] =
    useDeleteMyPrimeMembershipMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createMembership({ requestMessage }).unwrap();
      toast.success('Prime membership request submitted!');
      setRequestMessage('');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error || 'Request failed');
    }
  };

  const updateHandler = async (e) => {
    e.preventDefault();

    try {
      await updateMembership({ requestMessage }).unwrap();
      toast.success('Prime request updated!');
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error || 'Update failed');
    }
  };

  const deleteHandler = async () => {
    if (
      window.confirm('Are you sure you want to withdraw your Prime request?')
    ) {
      try {
        await deleteMembership().unwrap();
        toast.success('Prime request withdrawn');
        setRequestMessage('');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error || 'Withdrawal failed');
      }
    }
  };

  if (isLoading) return <Loader />;

  // A 404 means the customer has not requested Prime yet.
  const noMembership =
    error && (error.status === 404 || error.originalStatus === 404);

  if (error && !noMembership) {
    return (
      <Message variant='danger'>
        {error?.data?.message ||
          error.error ||
          'Could not load Prime membership'}
      </Message>
    );
  }

  return (
    <Row className='justify-content-md-center'>
      <Col md={8}>
        <h1>Prime Membership</h1>

        <Card className='my-3 p-4'>
          <Card.Body>
            <h3>ProShop Prime</h3>
            <p>
              Request Prime membership and let an administrator review your
              application.
            </p>

            <Alert variant='info'>
              Membership is currently managed by an administrator. No payment is
              collected through this request.
            </Alert>

            {noMembership || !membership ? (
              <>
                <h4>Request Membership</h4>

                <Form onSubmit={submitHandler}>
                  <Form.Group className='my-3' controlId='requestMessage'>
                    <Form.Label>
                      Why would you like Prime membership?
                    </Form.Label>
                    <Form.Control
                      as='textarea'
                      rows={3}
                      maxLength={500}
                      value={requestMessage}
                      onChange={(e) => setRequestMessage(e.target.value)}
                      placeholder='Write a short message (optional)'
                    />
                  </Form.Group>

                  <Button type='submit' disabled={creating}>
                    {creating ? 'Submitting...' : 'Request Prime'}
                  </Button>
                </Form>
              </>
            ) : (
              <>
                <h4>
                  Status:{' '}
                  <strong className='text-capitalize'>
                    {membership.status}
                  </strong>
                </h4>

                <p>
                  Requested:{' '}
                  {membership.requestedAt
                    ? new Date(membership.requestedAt).toLocaleDateString()
                    : 'N/A'}
                </p>

                {membership.approvedAt && (
                  <p>
                    Approved:{' '}
                    {new Date(membership.approvedAt).toLocaleDateString()}
                  </p>
                )}

                {membership.status === 'pending' ? (
                  <>
                    <Form onSubmit={updateHandler}>
                      <Form.Group className='my-3' controlId='updateMessage'>
                        <Form.Label>Update your request message</Form.Label>
                        <Form.Control
                          as='textarea'
                          rows={3}
                          maxLength={500}
                          value={requestMessage}
                          onChange={(e) => setRequestMessage(e.target.value)}
                          placeholder={
                            membership.requestMessage || 'Enter a message'
                          }
                        />
                      </Form.Group>

                      <Button type='submit' disabled={updating}>
                        {updating ? 'Updating...' : 'Update Request'}
                      </Button>
                    </Form>

                    <Button
                      className='mt-3'
                      variant='danger'
                      onClick={deleteHandler}
                      disabled={deleting}
                    >
                      {deleting ? 'Withdrawing...' : 'Withdraw Request'}
                    </Button>
                  </>
                ) : (
                  <Alert
                    variant={
                      membership.status === 'active' ? 'success' : 'warning'
                    }
                  >
                    {membership.status === 'active'
                      ? 'Your Prime membership is active.'
                      : `Your membership status is ${membership.status}. Contact an administrator if you need assistance.`}
                  </Alert>
                )}
              </>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default PrimeMembershipScreen;
